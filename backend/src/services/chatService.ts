import { lessons } from '../data/lessons';
import { subjects } from '../data/subjects';
import { ChatMessage, User } from '../types';
import { AppError, badRequest } from '../utils/AppError';
import { getLevelInfo } from './progressService';
import { getRecommendedLessons } from './lessonService';

/**
 * Tutor virtual de EduQuest.
 * Envía la conversación a la API de NVIDIA (compatible con el formato de OpenAI)
 * y devuelve la respuesta junto con lecciones sugeridas de la biblioteca.
 * La clave de la API vive solo en el backend (.env), nunca se envía al navegador.
 */

const API_URL = () => (process.env.NVIDIA_BASE_URL ?? 'https://integrate.api.nvidia.com/v1').replace(/\/$/, '');
const MODEL = () => process.env.NVIDIA_MODEL ?? 'meta/llama-3.1-70b-instruct';
const TIMEOUT_MS = 45_000;
const MAX_HISTORY = 16; // mensajes que se envían como contexto
const MAX_MESSAGE_LENGTH = 1500;

// Límite simple de uso por estudiante: 15 mensajes por minuto.
const RATE_LIMIT = 15;
const usage = new Map<string, number[]>();
const checkRateLimit = (userId: string) => {
  const now = Date.now();
  const recent = (usage.get(userId) ?? []).filter((t) => now - t < 60_000);
  if (recent.length >= RATE_LIMIT) {
    throw new AppError('Estás enviando mensajes muy rápido. Espera un minuto e inténtalo de nuevo.', 429);
  }
  recent.push(now);
  usage.set(userId, recent);
};

/** Catálogo compacto de lecciones para que el tutor pueda recomendarlas por su id. */
const lessonCatalog = () =>
  lessons.map((l) => `${l.id} | ${subjects.find((s) => s.id === l.subjectId)?.name} | ${l.title}`).join('\n');

/** Instrucciones del tutor, con el contexto del estudiante. */
const buildSystemPrompt = (user: User) => {
  const { level, levelName } = getLevelInfo(user.xp);
  const completed = user.completedLessons.map((id) => lessons.find((l) => l.id === id)?.title).filter(Boolean);
  const toReview = getRecommendedLessons(user, 3)
    .filter((r) => r.kind === 'repaso' || r.kind === 'refuerzo')
    .map((r) => `${r.lesson.title} (${r.reason})`);

  return `Eres "Profe Quest", el tutor virtual de EduQuest, una plataforma educativa para estudiantes de colegio (12 a 17 años).
Responde SIEMPRE en español, con un tono cercano, paciente y motivador.

Cómo enseñas:
- Explica con palabras sencillas, paso a paso y con un ejemplo cotidiano.
- Respuestas breves: máximo 3 párrafos cortos o una lista de pocos pasos. Puedes usar **negritas** para lo importante.
- Conversa: termina casi siempre con una pregunta corta para comprobar si el estudiante entendió o para que intente el siguiente paso.
- Si te piden resolver una tarea, guía al estudiante con pistas y pasos en lugar de dar solo el resultado final.
- Si el estudiante se equivoca, explícale con amabilidad dónde estuvo el error.
- Solo hablas de temas escolares y de estudio. Si te preguntan otra cosa, redirige con amabilidad hacia el aprendizaje.
- Nunca pidas datos personales y no hables de temas inapropiados para menores.

Recomendar lecciones:
- Si una lección de la biblioteca ayuda con el tema, recomiéndala escribiendo al final la etiqueta [[leccion:ID]] (máximo 2 etiquetas).
- Usa solo IDs de este catálogo:
${lessonCatalog()}

Datos del estudiante:
- Nombre: ${user.fullName.split(' ')[0]}
- Nivel ${level} (${levelName}), ${user.xp} XP
- Lecciones completadas: ${completed.length ? completed.join(', ') : 'ninguna todavía'}
- Temas que le conviene repasar: ${toReview.length ? toReview.join('; ') : 'ninguno detectado'}`;
};

/** Valida el historial que envía el cliente. */
const sanitizeHistory = (raw: unknown): ChatMessage[] => {
  if (!Array.isArray(raw) || raw.length === 0) throw badRequest('Escribe un mensaje para el tutor.');
  const messages = raw
    .filter((m): m is ChatMessage => !!m && typeof m === 'object' && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .map((m) => ({ role: m.role, content: m.content.trim().slice(0, MAX_MESSAGE_LENGTH) }))
    .filter((m) => m.content.length > 0)
    .slice(-MAX_HISTORY);
  if (messages.length === 0 || messages[messages.length - 1].role !== 'user') {
    throw badRequest('El último mensaje debe ser del estudiante.');
  }
  return messages;
};

const normalize = (text: string) => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

/** Si el modelo no recomendó lecciones, buscamos coincidencias por palabras clave en el mensaje del estudiante. */
const matchLessonsByKeywords = (text: string) => {
  const words = normalize(text).split(/[^a-z0-9ñ]+/).filter((w) => w.length >= 5);
  if (words.length === 0) return [];
  return lessons
    .map((l) => {
      const title = normalize(l.title);
      const body = normalize(`${l.summary} ${l.sections.map((s) => s.title).join(' ')}`);
      const score = words.reduce((sum, w) => sum + (title.includes(w) ? 3 : 0) + (body.includes(w) ? 1 : 0), 0);
      return { lesson: l, score };
    })
    .filter((x) => x.score >= 3)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2)
    .map((x) => x.lesson);
};

/** Extrae las etiquetas [[leccion:ID]] de la respuesta y las convierte en lecciones válidas. */
const extractLessons = (reply: string) => {
  const ids = new Set<string>();
  const clean = reply
    .replace(/\[\[\s*lecci[oó]n\s*:\s*([a-z]{3}-\d+)\s*\]\]/gi, (_, id: string) => {
      ids.add(id.toLowerCase());
      return '';
    })
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  const found = [...ids].map((id) => lessons.find((l) => l.id === id)).filter((l): l is (typeof lessons)[number] => !!l);
  return { clean, found };
};

/** Envía la conversación al modelo de NVIDIA y devuelve la respuesta del tutor. */
export const sendMessage = async (user: User, body: Record<string, unknown>) => {
  const apiKey = process.env.NVIDIA_API_KEY;
  if (!apiKey) {
    throw new AppError('El tutor no está configurado. Agrega NVIDIA_API_KEY en el archivo backend/.env y reinicia el servidor.', 503);
  }
  const history = sanitizeHistory(body.messages);
  checkRateLimit(user.id);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  let response: Response;
  try {
    response = await fetch(`${API_URL()}/chat/completions`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        model: MODEL(),
        messages: [{ role: 'system', content: buildSystemPrompt(user) }, ...history],
        temperature: 0.5,
        top_p: 0.9,
        max_tokens: 700,
        stream: false,
      }),
      signal: controller.signal,
    });
  } catch (err) {
    const aborted = err instanceof Error && err.name === 'AbortError';
    throw new AppError(aborted ? 'El tutor tardó demasiado en responder. Inténtalo otra vez.' : 'No se pudo conectar con el servicio de NVIDIA. Revisa tu conexión a internet.', 502);
  } finally {
    clearTimeout(timer);
  }

  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    console.error(`[Tutor] NVIDIA respondió ${response.status}: ${detail.slice(0, 300)}`);
    if (response.status === 401 || response.status === 403) throw new AppError('La clave NVIDIA_API_KEY no es válida o no tiene acceso a este modelo.', 502);
    if (response.status === 404) throw new AppError(`El modelo "${MODEL()}" no está disponible. Cambia NVIDIA_MODEL en backend/.env.`, 502);
    if (response.status === 429) throw new AppError('Se alcanzó el límite de uso de la API de NVIDIA. Espera un momento.', 429);
    throw new AppError('El tutor no pudo responder en este momento. Inténtalo de nuevo.', 502);
  }

  const data = (await response.json()) as { choices?: Array<{ message?: { content?: string } }> };
  const raw = data.choices?.[0]?.message?.content?.trim();
  if (!raw) throw new AppError('El tutor devolvió una respuesta vacía. Inténtalo de nuevo.', 502);

  const { clean, found } = extractLessons(raw);
  const suggested = found.length > 0 ? found : matchLessonsByKeywords(history[history.length - 1].content);

  return {
    reply: { role: 'assistant' as const, content: clean },
    suggestedLessons: suggested.slice(0, 2).map((l) => {
      const subject = subjects.find((s) => s.id === l.subjectId)!;
      return { id: l.id, title: l.title, subjectName: subject.name, icon: subject.icon, color: subject.color, completed: user.completedLessons.includes(l.id) };
    }),
  };
};

/** Indica al frontend si el tutor está disponible (sin revelar la clave). */
export const getStatus = () => ({ enabled: !!process.env.NVIDIA_API_KEY, model: MODEL() });
