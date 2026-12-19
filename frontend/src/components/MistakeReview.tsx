import { Link } from 'react-router-dom';
import type { GameQuestion } from '../types';

/** Nombres de las materias (los ids son fijos en el backend). */
const SUBJECT_NAMES: Record<string, string> = {
  matematicas: 'Matemáticas',
  ciencias: 'Ciencias Naturales',
  lengua: 'Lengua y Literatura',
  historia: 'Historia',
  ingles: 'Inglés',
  informatica: 'Informática',
};

interface MistakeReviewProps {
  questions: GameQuestion[];
  answers: number[];
  subjectNames?: Record<string, string>;
}

/**
 * Resumen de errores al final de un juego: cada pregunta fallada con la
 * respuesta del estudiante, la correcta, la explicación y un enlace para repasar.
 */
export default function MistakeReview({ questions, answers, subjectNames = SUBJECT_NAMES }: MistakeReviewProps) {
  const mistakes = questions
    .map((q, i) => ({ q, selected: answers[i] ?? -1, number: i + 1 }))
    .filter(({ q, selected }) => selected !== q.correctIndex);

  if (mistakes.length === 0) {
    return <p className="text-muted mb-0">No tuviste errores. ¡Excelente trabajo!</p>;
  }

  return (
    <div className="text-start">
      <h3 className="h6 fw-bold mb-3">
        <i className="bi bi-journal-text me-2" aria-hidden="true" />
        Repasa tus errores ({mistakes.length})
      </h3>
      <ol className="list-unstyled d-grid gap-2 mb-0">
        {mistakes.map(({ q, selected, number }) => (
          <li key={q.id} className="feedback-box wrong">
            <div className="fw-semibold mb-1">
              {number}. {q.question}
            </div>
            <div className="small">
              Tu respuesta: <strong>{selected >= 0 ? q.options[selected] : 'Sin responder'}</strong> · Correcta:{' '}
              <strong style={{ color: 'var(--eq-green)' }}>{q.options[q.correctIndex]}</strong>
            </div>
            <div className="small mt-1">{q.explanation}</div>
            {q.subjectId && (
              <Link to={`/biblioteca/${q.subjectId}`} className="small d-inline-block mt-1">
                Repasar {subjectNames[q.subjectId] ?? 'esta materia'} →
              </Link>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
