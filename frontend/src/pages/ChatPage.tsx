import { Fragment, useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from 'react';
import { Alert, Button, Form } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import { PageHeader } from '../components/Feedback';
import SpeakButton from '../components/SpeakButton';
import { useAuth } from '../hooks/useContexts';
import { getErrorMessage } from '../services/api';
import { chatService } from '../services/chatService';
import type { ChatMessage, SuggestedLesson } from '../types';

interface UiMessage extends ChatMessage {
  id: number;
  suggestions?: SuggestedLesson[];
  /** Los mensajes locales (saludo inicial) no se envían al modelo. */
  local?: boolean;
}

const quickPrompts = [
  'Explícame las fracciones con un ejemplo',
  '¿Cómo resuelvo 2x + 3 = 11?',
  'Hazme una pregunta de Historia',
  '¿Qué lección me recomiendas repasar?',
];

/** Convierte **negritas** en <strong> sin usar HTML peligroso. */
const renderInline = (text: string) =>
  text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : <Fragment key={i}>{part}</Fragment>,
  );

/** Formato sencillo: párrafos y listas con "-", "*" o "1.". */
const renderMessage = (text: string): ReactNode => {
  const blocks = text.split(/\n{2,}/);
  return blocks.map((block, i) => {
    const lines = block.split('\n');
    const isList = lines.every((l) => /^\s*([-*•]|\d+[.)])\s+/.test(l));
    if (isList) {
      const ordered = /^\s*\d/.test(lines[0]);
      const items = lines.map((l, j) => <li key={j}>{renderInline(l.replace(/^\s*([-*•]|\d+[.)])\s+/, ''))}</li>);
      return ordered ? <ol key={i} className="mb-2 ps-3">{items}</ol> : <ul key={i} className="mb-2 ps-3">{items}</ul>;
    }
    return (
      <p key={i} className="mb-2">
        {lines.map((l, j) => (
          <Fragment key={j}>
            {j > 0 && <br />}
            {renderInline(l)}
          </Fragment>
        ))}
      </p>
    );
  });
};

let nextId = 1;

/**
 * Tutor virtual: chat de ida y vuelta con un modelo de lenguaje de NVIDIA.
 * Se envía todo el historial en cada mensaje para que el tutor recuerde la conversación.
 */
export default function ChatPage() {
  const { user } = useAuth();
  const location = useLocation();
  const initialTopic = (location.state as { topic?: string } | null)?.topic ?? '';
  const firstName = user?.fullName.split(' ')[0] ?? '';

  const welcome = (): UiMessage => ({
    id: nextId++,
    role: 'assistant',
    local: true,
    content: `¡Hola, ${firstName}! Soy **Profe Quest**, tu tutor virtual. Pregúntame cualquier duda de tus materias y te la explico paso a paso. También puedo hacerte preguntas para practicar y recomendarte lecciones.`,
  });

  const [messages, setMessages] = useState<UiMessage[]>(() => [welcome()]);
  const [input, setInput] = useState(initialTopic);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [enabled, setEnabled] = useState<boolean | null>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    chatService
      .getStatus()
      .then((res) => setEnabled(res.data.enabled))
      .catch(() => setEnabled(false));
    inputRef.current?.focus();
  }, []);

  // Desplazar al último mensaje.
  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, sending]);

  const send = async (text: string) => {
    const content = text.trim();
    if (!content || sending) return;
    setError(null);
    const userMessage: UiMessage = { id: nextId++, role: 'user', content };
    const updated = [...messages, userMessage];
    setMessages(updated);
    setInput('');
    setSending(true);
    try {
      // Historial que entiende el modelo (sin el saludo local).
      const history: ChatMessage[] = updated.filter((m) => !m.local).map(({ role, content: c }) => ({ role, content: c }));
      const res = await chatService.sendMessage(history);
      setMessages((prev) => [...prev, { id: nextId++, ...res.data.reply, suggestions: res.data.suggestedLessons }]);
    } catch (err) {
      setError(getErrorMessage(err));
      // Devolvemos el texto al campo para que pueda reintentar.
      setMessages((prev) => prev.filter((m) => m.id !== userMessage.id));
      setInput(content);
    } finally {
      setSending(false);
      inputRef.current?.focus();
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void send(input);
  };

  // Enter envía, Shift + Enter hace salto de línea.
  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void send(input);
    }
  };

  const reset = () => {
    setMessages([welcome()]);
    setError(null);
    setInput('');
  };

  return (
    <>
      <PageHeader
        title="Tutor virtual"
        subtitle="Conversa con Profe Quest: pregunta, responde y aprende paso a paso."
        icon="bi-chat-dots-fill"
        actions={
          <Button className="btn-ghost" onClick={reset} disabled={sending || messages.length <= 1}>
            <i className="bi bi-arrow-counterclockwise me-1" aria-hidden="true" /> Nueva conversación
          </Button>
        }
      />

      {enabled === false && (
        <Alert variant="warning">
          <strong>El tutor aún no está configurado.</strong> Agrega tu clave en <code>backend/.env</code> como{' '}
          <code>NVIDIA_API_KEY=nvapi-...</code> y reinicia el backend. Puedes obtener una clave en build.nvidia.com.
        </Alert>
      )}

      <div className="eq-card chat-shell overflow-hidden">
        <div className="chat-log" ref={logRef} role="log" aria-live="polite" aria-label="Conversación con el tutor">
          {messages.map((m) => (
            <div key={m.id} className={`chat-row ${m.role}`}>
              {m.role === 'assistant' && (
                <span className="chat-avatar" aria-hidden="true">
                  <i className="bi bi-mortarboard-fill" />
                </span>
              )}
              <div>
                <div className="chat-bubble">
                  <span className="visually-hidden">{m.role === 'user' ? 'Tú dijiste:' : 'El tutor dice:'}</span>
                  {m.role === 'assistant' ? renderMessage(m.content) : m.content}
                </div>
                {m.role === 'assistant' && (
                  <div className="d-flex flex-wrap align-items-center gap-2 mt-2">
                    <SpeakButton text={m.content.replace(/\*\*/g, '')} label="Escuchar" />
                    {m.suggestions?.map((s) => (
                      <Link key={s.id} to={`/lecciones/${s.id}`} className="chat-suggestion text-decoration-none">
                        <i className={`bi ${s.icon} me-1`} style={{ color: s.color }} aria-hidden="true" />
                        {s.completed ? 'Repasar' : 'Estudiar'}: {s.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          {sending && (
            <div className="chat-row assistant">
              <span className="chat-avatar" aria-hidden="true">
                <i className="bi bi-mortarboard-fill" />
              </span>
              <div className="chat-bubble typing" aria-label="El tutor está escribiendo">
                <span /> <span /> <span />
              </div>
            </div>
          )}
        </div>

        <div className="chat-input">
          {messages.length <= 1 && (
            <div className="d-flex flex-wrap gap-2 mb-2">
              {quickPrompts.map((p) => (
                <button key={p} type="button" className="chat-suggestion" onClick={() => void send(p)} disabled={sending || enabled === false}>
                  {p}
                </button>
              ))}
            </div>
          )}
          {error && (
            <Alert variant="danger" className="py-2 small mb-2" dismissible onClose={() => setError(null)}>
              {error}
            </Alert>
          )}
          <Form onSubmit={handleSubmit} className="d-flex gap-2 align-items-end">
            <Form.Group className="flex-grow-1" controlId="chat-input">
              <Form.Label className="visually-hidden">Escribe tu mensaje</Form.Label>
              <Form.Control
                as="textarea"
                ref={inputRef}
                rows={1}
                maxLength={1500}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Escribe tu pregunta... (Enter para enviar, Shift + Enter para nueva línea)"
                disabled={enabled === false}
                style={{ resize: 'none', maxHeight: 160 }}
              />
            </Form.Group>
            <Button type="submit" className="btn-eq px-3" disabled={sending || !input.trim() || enabled === false} aria-label="Enviar mensaje">
              <i className="bi bi-send-fill" aria-hidden="true" />
            </Button>
          </Form>
          <p className="small text-muted mb-0 mt-2">
            <i className="bi bi-info-circle me-1" aria-hidden="true" />
            El tutor usa inteligencia artificial y puede equivocarse. Contrasta lo importante con tus lecciones o tu profesor.
          </p>
        </div>
      </div>
    </>
  );
}
