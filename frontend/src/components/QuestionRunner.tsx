import { useEffect, useRef, useState } from 'react';
import { Button, ProgressBar } from 'react-bootstrap';
import type { GameQuestion } from '../types';
import QuestionCard from './QuestionCard';

/** Nombres cortos de las materias para los enlaces de repaso. */
const SUBJECT_NAMES: Record<string, string> = {
  matematicas: 'Matemáticas',
  ciencias: 'Ciencias Naturales',
  lengua: 'Lengua y Literatura',
  historia: 'Historia',
  ingles: 'Inglés',
  informatica: 'Informática',
};

interface QuestionRunnerProps {
  questions: GameQuestion[];
  /** Texto a la izquierda del contador, por ejemplo el nombre de la materia. */
  label?: string;
  /** Muestra la pregunta en grande (para operaciones matemáticas). */
  large?: boolean;
  /** Se llama con todas las respuestas cuando el estudiante termina. */
  onFinish: (answers: number[]) => void;
}

/**
 * Serie de preguntas a ritmo propio: sin temporizador.
 * El estudiante responde, lee la explicación y pulsa "Siguiente" cuando quiera.
 */
export default function QuestionRunner({ questions, label, large = false, onFinish }: QuestionRunnerProps) {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const startedAt = useRef(Date.now());
  const [elapsed, setElapsed] = useState(0);
  const nextRef = useRef<HTMLButtonElement>(null);

  // Cronómetro informativo (no limita el tiempo).
  useEffect(() => {
    const id = window.setInterval(() => setElapsed(Math.floor((Date.now() - startedAt.current) / 1000)), 1000);
    return () => window.clearInterval(id);
  }, []);

  const question = questions[current];
  const selected = answers[current] ?? null;
  const score = answers.filter((a, i) => questions[i] && a === questions[i].correctIndex).length;
  const isLast = current + 1 >= questions.length;

  const select = (index: number) => {
    if (answers[current] !== undefined) return;
    setAnswers((prev) => {
      const next = [...prev];
      next[current] = index;
      return next;
    });
  };

  // Tras responder, el foco va al botón "Siguiente" (útil con teclado).
  useEffect(() => {
    if (selected !== null) nextRef.current?.focus();
  }, [selected]);

  const next = () => {
    if (isLast) onFinish(questions.map((_, i) => answers[i] ?? -1));
    else setCurrent((c) => c + 1);
  };

  const minutes = Math.floor(elapsed / 60);
  const seconds = String(elapsed % 60).padStart(2, '0');

  return (
    <div className="mx-auto" style={{ maxWidth: 760 }}>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
        <span className="fw-semibold">
          {label ? `${label} · ` : ''}Pregunta {current + 1} de {questions.length}
        </span>
        <div className="d-flex gap-2">
          <span className="stat-chip">
            <i className="bi bi-check2-circle" style={{ color: 'var(--eq-green)' }} aria-hidden="true" /> {score} correctas
          </span>
          <span className="stat-chip" aria-label={`Tiempo transcurrido: ${minutes} minutos y ${seconds} segundos`}>
            <i className="bi bi-clock" aria-hidden="true" /> {minutes}:{seconds}
          </span>
        </div>
      </div>
      <ProgressBar now={((current + (selected !== null ? 1 : 0)) / questions.length) * 100} className="mb-4" style={{ height: 6 }} aria-hidden="true" />

      <div className={`eq-card p-4 p-md-5 ${large ? 'text-center' : ''}`}>
        <QuestionCard
          idPrefix={question.id}
          question={question}
          selectedIndex={selected}
          revealed={selected !== null}
          onSelect={select}
          large={large}
          studyLink={question.subjectId ? { to: `/biblioteca/${question.subjectId}`, label: `Repasar lecciones de ${SUBJECT_NAMES[question.subjectId] ?? 'esta materia'}` } : undefined}
        />
        {selected !== null && (
          <div className="text-end mt-4">
            <Button ref={nextRef} className="btn-eq px-4" onClick={next}>
              {isLast ? 'Ver resultado' : 'Siguiente pregunta'}
              <i className="bi bi-arrow-right ms-2" aria-hidden="true" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
