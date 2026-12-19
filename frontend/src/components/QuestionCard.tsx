import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import type { GameQuestion } from '../types';
import SpeakButton from './SpeakButton';

interface QuestionCardProps {
  question: Pick<GameQuestion, 'question' | 'options' | 'correctIndex' | 'explanation'>;
  selectedIndex: number | null;
  revealed: boolean;
  onSelect: (index: number) => void;
  showExplanation?: boolean;
  large?: boolean;
  /** Permite responder con las teclas 1-4 o A-D. */
  keyboardShortcuts?: boolean;
  /** Identificador único cuando hay varias preguntas en la misma página. */
  idPrefix?: string;
  /** Enlace para estudiar el tema cuando la respuesta es incorrecta. */
  studyLink?: { to: string; label: string };
}

const KEYS = ['A', 'B', 'C', 'D'];

/**
 * Pregunta con cuatro opciones reutilizable en lecciones y juegos.
 * Al responder muestra si fue correcta; si fue incorrecta explica
 * qué respondió el estudiante, cuál era la respuesta correcta y por qué.
 */
export default function QuestionCard({
  question,
  selectedIndex,
  revealed,
  onSelect,
  showExplanation = true,
  large = false,
  keyboardShortcuts = true,
  idPrefix = 'question',
  studyLink,
}: QuestionCardProps) {
  const titleId = `${idPrefix}-title`;

  useEffect(() => {
    if (!keyboardShortcuts || revealed) return;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      const key = e.key.toUpperCase();
      const index = ['1', '2', '3', '4'].includes(key) ? Number(key) - 1 : KEYS.indexOf(key);
      if (index >= 0 && index < question.options.length) onSelect(index);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [keyboardShortcuts, revealed, onSelect, question.options.length]);

  const isCorrect = selectedIndex === question.correctIndex;
  const correctText = question.options[question.correctIndex];
  const chosenText = selectedIndex !== null && selectedIndex >= 0 ? question.options[selectedIndex] : null;

  return (
    <div>
      <div className="d-flex align-items-start justify-content-between gap-3 mb-3">
        <h2 className={large ? 'math-question mb-0' : 'h5 fw-bold mb-0'} id={titleId}>
          {question.question}
        </h2>
        {!large && <SpeakButton text={`${question.question}. Opciones: ${question.options.map((o, i) => `${KEYS[i]}, ${o}`).join('. ')}`} label="Leer" />}
      </div>

      <div className="d-grid gap-2" role="group" aria-labelledby={titleId}>
        {question.options.map((option, index) => {
          let state = '';
          if (revealed && index === question.correctIndex) state = 'is-correct';
          else if (revealed && index === selectedIndex) state = 'is-wrong';
          return (
            <button
              key={`${option}-${index}`}
              type="button"
              className={`answer-option ${state}`}
              onClick={() => onSelect(index)}
              disabled={revealed}
              aria-pressed={selectedIndex === index}
            >
              <span className="option-key" aria-hidden="true">
                {KEYS[index]}
              </span>
              <span className="flex-grow-1">{option}</span>
              {state === 'is-correct' && <i className="bi bi-check-circle-fill" style={{ color: 'var(--eq-green)' }} aria-label="Respuesta correcta" />}
              {state === 'is-wrong' && <i className="bi bi-x-circle-fill" style={{ color: 'var(--eq-red)' }} aria-label="Tu respuesta, incorrecta" />}
            </button>
          );
        })}
      </div>

      {revealed && (
        <div className={`feedback-box mt-3 ${isCorrect ? 'correct' : 'wrong'}`} role="status" aria-live="polite">
          {isCorrect ? (
            <>
              <div className="fw-bold mb-1">
                <i className="bi bi-check-circle-fill me-2" style={{ color: 'var(--eq-green)' }} aria-hidden="true" />
                ¡Correcto! Muy bien.
              </div>
              {showExplanation && <p className="mb-0 small">{question.explanation}</p>}
            </>
          ) : (
            <>
              <div className="fw-bold mb-2">
                <i className="bi bi-lightbulb-fill me-2" style={{ color: 'var(--eq-amber)' }} aria-hidden="true" />
                No pasa nada, aprendamos de esto
              </div>
              <div className="small d-grid gap-1 mb-2">
                <div className="feedback-row">
                  <span className="text-muted" style={{ minWidth: 140 }}>Tu respuesta:</span>
                  <strong>{chosenText ?? 'Sin responder'}</strong>
                </div>
                <div className="feedback-row">
                  <span className="text-muted" style={{ minWidth: 140 }}>Respuesta correcta:</span>
                  <strong style={{ color: 'var(--eq-green)' }}>{correctText}</strong>
                </div>
              </div>
              <div className="small">
                <strong>¿Por qué?</strong> {question.explanation}
              </div>
              {studyLink && (
                <Link to={studyLink.to} className="small d-inline-block mt-2">
                  <i className="bi bi-book me-1" aria-hidden="true" />
                  {studyLink.label}
                </Link>
              )}
            </>
          )}
        </div>
      )}
      {keyboardShortcuts && !revealed && (
        <p className="small text-muted mt-2 mb-0">
          <i className="bi bi-keyboard me-1" aria-hidden="true" />
          Atajo: responde con las teclas 1-4 o A-D.
        </p>
      )}
    </div>
  );
}
