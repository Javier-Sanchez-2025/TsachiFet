import { db } from '../data/store';
import { games, memoryPairs } from '../data/games';
import { questionBank } from '../data/questions';
import { subjects } from '../data/subjects';
import { BankQuestion, GameId, GameQuestion, GameResult, GameSession, SubjectId, User } from '../types';
import { badRequest, forbidden, notFound } from '../utils/AppError';
import { generateId, randomInt, shuffle } from '../utils/helpers';
import { applyGain } from './progressService';

const SESSION_TTL_MS = 60 * 60 * 1000; // una partida debe enviarse en menos de 1 hora
const RELAMPAGO_QUESTIONS = 10;
const MATH_QUESTIONS = 10;
const QUIZ_QUESTIONS = 8;
const MEMORY_PAIRS = 6;

const findGame = (id: string) => {
  const game = games.find((g) => g.id === id);
  if (!game) throw notFound('El juego solicitado no existe.');
  return game;
};

/** Catálogo de juegos con estadísticas personales del usuario. */
export const getGames = (user?: User) =>
  games.map((game) => {
    const results = user ? user.gameResults.filter((r) => r.gameId === game.id) : [];
    return {
      ...game,
      timesPlayed: results.length,
      bestScore: results.length ? Math.max(...results.map((r) => r.score)) : null,
    };
  });

/** Mezcla las opciones de una pregunta y recalcula el índice correcto. */
const shuffleOptions = (q: BankQuestion): GameQuestion => {
  const indexed = q.options.map((text, index) => ({ text, isCorrect: index === q.correctIndex }));
  const mixed = shuffle(indexed);
  return {
    id: q.id,
    subjectId: q.subjectId,
    question: q.question,
    options: mixed.map((o) => o.text),
    correctIndex: mixed.findIndex((o) => o.isCorrect),
    explanation: q.explanation,
  };
};

/**
 * Genera una operación matemática con resultado entero, tres distractores distintos
 * y una explicación paso a paso para cuando el estudiante se equivoque.
 */
const generateMathQuestion = (index: number): GameQuestion => {
  const type = randomInt(0, 3);
  let a: number;
  let b: number;
  let answer: number;
  let symbol: string;
  let explanation: string;
  switch (type) {
    case 0: {
      a = randomInt(12, 99);
      b = randomInt(12, 99);
      answer = a + b;
      symbol = '+';
      const tens = Math.floor(a / 10) * 10 + Math.floor(b / 10) * 10;
      const units = (a % 10) + (b % 10);
      explanation = `Suma por partes. Decenas: ${Math.floor(a / 10) * 10} + ${Math.floor(b / 10) * 10} = ${tens}. Unidades: ${a % 10} + ${b % 10} = ${units}. Total: ${tens} + ${units} = ${answer}.`;
      break;
    }
    case 1:
      a = randomInt(30, 120);
      b = randomInt(5, a - 1);
      answer = a - b;
      symbol = '−';
      explanation = `Piensa cuánto le falta a ${b} para llegar a ${a}. Como ${b} + ${answer} = ${a}, entonces ${a} − ${b} = ${answer}.`;
      break;
    case 2:
      a = randomInt(3, 12);
      b = randomInt(3, 12);
      answer = a * b;
      symbol = '×';
      explanation = `${a} × ${b} es sumar ${a} un total de ${b} veces. Truco: ${a} × ${b - 1} = ${a * (b - 1)}, y si le sumas ${a} más obtienes ${answer}.`;
      break;
    default:
      b = randomInt(2, 12);
      answer = randomInt(2, 12);
      a = b * answer; // división exacta
      symbol = '÷';
      explanation = `${a} ÷ ${b} pregunta cuántas veces cabe ${b} en ${a}. Como ${b} × ${answer} = ${a}, el resultado es ${answer}.`;
  }

  const options = new Set<number>([answer]);
  const offsets = shuffle([-10, -3, -2, -1, 1, 2, 3, 10, 5, -5]);
  for (const offset of offsets) {
    if (options.size >= 4) break;
    const candidate = answer + offset;
    if (candidate >= 0) options.add(candidate);
  }
  const mixed = shuffle([...options]);
  return {
    id: `math-${index + 1}`,
    subjectId: 'matematicas',
    question: `${a} ${symbol} ${b} = ?`,
    options: mixed.map(String),
    correctIndex: mixed.indexOf(answer),
    explanation,
  };
};

/**
 * Crea una partida en memoria y devuelve sus preguntas.
 * La sesión permite que el servidor califique el resultado al enviarlo.
 */
export const createGameSession = (user: User, gameId: string, subjectParam?: string) => {
  const game = findGame(gameId);
  let questions: GameQuestion[] = [];
  let pairs: GameSession['pairs'] = [];
  let subjectId: SubjectId | undefined;

  switch (game.id) {
    case 'relampago':
      questions = shuffle(questionBank).slice(0, RELAMPAGO_QUESTIONS).map(shuffleOptions);
      break;
    case 'matematico':
      questions = Array.from({ length: MATH_QUESTIONS }, (_, i) => generateMathQuestion(i));
      break;
    case 'quiz': {
      if (!subjectParam) throw badRequest('Selecciona una materia para el quiz.');
      const subject = subjects.find((s) => s.id === subjectParam);
      if (!subject) throw notFound('La materia seleccionada no existe.');
      subjectId = subject.id;
      questions = shuffle(questionBank.filter((q) => q.subjectId === subject.id)).slice(0, QUIZ_QUESTIONS).map(shuffleOptions);
      break;
    }
    case 'memoria':
      pairs = shuffle(memoryPairs).slice(0, MEMORY_PAIRS);
      break;
  }

  const session: GameSession = {
    id: generateId('gs'),
    gameId: game.id,
    userId: user.id,
    subjectId,
    questions,
    pairs,
    createdAt: Date.now(),
    submitted: false,
  };
  db.gameSessions.set(session.id, session);

  // Las tarjetas del juego de memoria se mezclan aquí.
  const cards = shuffle(
    pairs.flatMap((p) => [
      { cardId: `${p.id}-a`, pairId: p.id, text: p.concept, kind: 'concepto' as const },
      { cardId: `${p.id}-b`, pairId: p.id, text: p.match, kind: 'pareja' as const },
    ]),
  );

  return {
    sessionId: session.id,
    game: { id: game.id, name: game.name, timeLimitSeconds: game.timeLimitSeconds },
    subjectId: subjectId ?? null,
    questions,
    cards,
  };
};

/** Calcula XP y monedas según el rendimiento. Las reglas están documentadas en cada juego. */
const calculateReward = (gameId: GameId, correct: number, total: number, moves = 0) => {
  const perfect = total > 0 && correct === total;
  switch (gameId) {
    case 'relampago':
      return { xp: correct * 10 + (perfect ? 20 : 0), coins: correct * 2 };
    case 'matematico':
      return { xp: correct * 8 + (perfect ? 20 : 0), coins: correct * 2 };
    case 'quiz':
      return { xp: correct * 10 + (perfect ? 25 : 0), coins: correct * 2 };
    case 'memoria': {
      if (correct < total) return { xp: correct * 5, coins: correct };
      const extraMoves = Math.max(0, moves - total);
      return { xp: 20 + Math.max(0, 40 - extraMoves * 4), coins: 10 };
    }
  }
};

/** Recibe el resultado de una partida, lo califica y actualiza el progreso del estudiante. */
export const submitGame = (user: User, gameId: string, body: Record<string, unknown>) => {
  const game = findGame(gameId);
  const sessionId = typeof body.sessionId === 'string' ? body.sessionId : '';
  const session = db.gameSessions.get(sessionId);

  if (!session) throw notFound('La partida no existe o ya expiró. Inicia una nueva.');
  if (session.userId !== user.id) throw forbidden('Esta partida pertenece a otro usuario.');
  if (session.gameId !== game.id) throw badRequest('La partida no corresponde a este juego.');
  if (session.submitted) throw badRequest('Esta partida ya fue enviada.');
  if (Date.now() - session.createdAt > SESSION_TTL_MS) {
    db.gameSessions.delete(session.id);
    throw badRequest('La partida expiró. Inicia una nueva.');
  }

  const durationSeconds = Math.max(0, Math.min(3600, Math.round(Number(body.durationSeconds) || 0)));
  let correct = 0;
  let total = 0;
  let moves: number | undefined;
  let review: Array<{ questionId: string; selectedIndex: number; correctIndex: number; isCorrect: boolean }> = [];

  if (game.id === 'memoria') {
    const matched = Array.isArray(body.matchedPairIds) ? body.matchedPairIds.filter((id): id is string => typeof id === 'string') : [];
    const validIds = new Set(session.pairs.map((p) => p.id));
    correct = new Set(matched.filter((id) => validIds.has(id))).size;
    total = session.pairs.length;
    moves = Math.round(Number(body.moves) || 0);
    if (moves < correct) throw badRequest('El número de movimientos no es válido.');
  } else {
    const answers = Array.isArray(body.answers) ? body.answers : null;
    if (!answers) throw badRequest('Debes enviar las respuestas de la partida.');
    total = session.questions.length;
    review = session.questions.map((q, i) => {
      const selectedIndex = typeof answers[i] === 'number' ? (answers[i] as number) : -1;
      const isCorrect = selectedIndex === q.correctIndex;
      if (isCorrect) correct++;
      return { questionId: q.id, selectedIndex, correctIndex: q.correctIndex, isCorrect };
    });
    user.correctAnswers += correct;
    user.totalAnswers += total;
  }

  session.submitted = true;
  const reward = calculateReward(game.id, correct, total, moves);
  const score = game.id === 'memoria'
    ? (moves && correct === total ? Math.round((total / moves) * 100) : Math.round((correct / Math.max(total, 1)) * 100))
    : Math.round((correct / Math.max(total, 1)) * 100);
  const perfect = game.id !== 'memoria' && total > 0 && correct === total;

  const result: GameResult = {
    id: generateId('gr'),
    gameId: game.id,
    score,
    correct,
    total,
    xpEarned: reward.xp,
    coinsEarned: reward.coins,
    durationSeconds,
    moves,
    subjectId: session.subjectId,
    playedAt: new Date().toISOString(),
  };
  user.gameResults.push(result);

  const subjectName = session.subjectId ? ` de ${subjects.find((s) => s.id === session.subjectId)?.name}` : '';
  const outcome = applyGain(user, {
    xp: reward.xp,
    coins: reward.coins,
    activityType: 'game',
    description: `Jugó ${game.name}${subjectName} (${correct}/${total})`,
    metrics: {
      games_played: 1,
      correct_answers: game.id === 'memoria' ? 0 : correct,
      perfect_games: perfect ? 1 : 0,
      memory_completed: game.id === 'memoria' && correct === total ? 1 : 0,
    },
  });

  db.gameSessions.delete(session.id);
  return { result, review, outcome };
};
