import { useState } from 'react';
import { Badge, Button } from 'react-bootstrap';
import { Link, useParams } from 'react-router-dom';
import { ErrorState, Loader } from '../components/Feedback';
import QuestionCard from '../components/QuestionCard';
import SpeakButton from '../components/SpeakButton';
import { useApi } from '../hooks/useApi';
import { useAuth, useToast } from '../hooks/useContexts';
import { getErrorMessage } from '../services/api';
import { lessonService } from '../services/lessonService';
import type { CompleteLessonResponse } from '../types';

/** Vista de una lección: secciones, ejemplos, preguntas de repaso y botón para completar. */
export default function LessonPage() {
  const { lessonId = '' } = useParams();
  const { refreshUser } = useAuth();
  const { notify, celebrate } = useToast();
  const { data: lesson, loading, error, reload } = useApi(() => lessonService.getLesson(lessonId), [lessonId]);

  const [answers, setAnswers] = useState<Record<number, number>>({});
  // Pregunta de repaso visible. Si es igual al total, se muestra el resumen final.
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [completion, setCompletion] = useState<CompleteLessonResponse | null>(null);

  // Reiniciar el estado al cambiar de lección.
  const [currentId, setCurrentId] = useState(lessonId);
  if (currentId !== lessonId) {
    setCurrentId(lessonId);
    setAnswers({});
    setStep(0);
    setCompletion(null);
  }

  if (loading) return <Loader text="Cargando lección..." />;
  if (error || !lesson) return <ErrorState message={error ?? 'Lección no encontrada.'} onRetry={reload} />;

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === lesson.reviewQuestions.length;
  const fullText = [lesson.title, lesson.summary, ...lesson.sections.map((s) => `${s.title}. ${s.content}`), 'Ejemplos:', ...lesson.examples].join('. ');

  const handleComplete = async () => {
    if (!allAnswered) {
      notify('Responde todas las preguntas de repaso antes de completar la lección.', 'warning');
      return;
    }
    setSubmitting(true);
    try {
      const ordered = lesson.reviewQuestions.map((_, i) => answers[i]);
      const res = await lessonService.completeLesson(lesson.id, ordered);
      setCompletion(res.data);
      if (res.data.alreadyCompleted) notify(res.message, 'info');
      else celebrate(res.data.outcome);
      await refreshUser();
    } catch (err) {
      notify(getErrorMessage(err), 'danger');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <article className="mx-auto" style={{ maxWidth: 860 }}>
      <nav aria-label="Ruta de navegación" className="mb-3">
        <ol className="breadcrumb small">
          <li className="breadcrumb-item"><Link to="/biblioteca">Biblioteca</Link></li>
          <li className="breadcrumb-item"><Link to={`/biblioteca/${lesson.subject.id}`}>{lesson.subject.name}</Link></li>
          <li className="breadcrumb-item active" aria-current="page">{lesson.title}</li>
        </ol>
      </nav>

      <header className="eq-card p-4 p-md-5 mb-4" style={{ borderTop: `4px solid ${lesson.subject.color}` }}>
        <div className="d-flex flex-wrap gap-2 mb-3">
          <Badge bg="light" text="dark" className="border">
            <i className={`bi ${lesson.subject.icon} me-1`} aria-hidden="true" />
            {lesson.subject.name}
          </Badge>
          <Badge bg="light" text="dark" className="border">{lesson.difficulty}</Badge>
          <Badge bg="light" text="dark" className="border"><i className="bi bi-clock me-1" aria-hidden="true" />{lesson.estimatedMinutes} min</Badge>
          <Badge bg="warning" text="dark"><i className="bi bi-lightning-charge-fill me-1" aria-hidden="true" />{lesson.xpReward} XP + bonus</Badge>
          {lesson.completed && <Badge bg="success"><i className="bi bi-check-circle me-1" aria-hidden="true" />Completada</Badge>}
        </div>
        <h1 className="h2 fw-bold">{lesson.title}</h1>
        <p className="text-muted lead mb-3">{lesson.summary}</p>
        <SpeakButton text={fullText} label="Escuchar lección completa" />
      </header>

      {/* Contenido por secciones */}
      {lesson.sections.map((section, i) => (
        <section key={section.title} className="eq-card p-4 mb-3" aria-labelledby={`section-${i}`}>
          <div className="d-flex justify-content-between align-items-start gap-3 mb-2">
            <h2 id={`section-${i}`} className="h5 fw-bold mb-0">
              <span className="text-gradient me-2">{i + 1}.</span>
              {section.title}
            </h2>
            <SpeakButton text={`${section.title}. ${section.content}`} label="Leer" />
          </div>
          <p className="lesson-content mb-0">{section.content}</p>
        </section>
      ))}

      {/* Ejemplos */}
      <section className="eq-card p-4 mb-4" aria-labelledby="examples-title">
        <h2 id="examples-title" className="h5 fw-bold mb-3">
          <i className="bi bi-lightbulb-fill text-warning me-2" aria-hidden="true" />
          Ejemplos
        </h2>
        <div className="d-grid gap-2">
          {lesson.examples.map((example) => (
            <div key={example} className="example-box">{example}</div>
          ))}
        </div>
      </section>

      {/* Preguntas de repaso: una a la vez, el estudiante avanza cuando quiere */}
      <section aria-labelledby="review-title" className="eq-card p-4 p-md-5 mb-4" id="repaso">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
          <div>
            <h2 id="review-title" className="h4 mb-1">Preguntas de repaso</h2>
            <p className="text-muted small mb-0">Sin prisa: responde, lee la explicación y continúa. Cada acierto suma 5 XP extra.</p>
          </div>
          <nav className="step-dots" aria-label="Preguntas de repaso">
            {lesson.reviewQuestions.map((q, i) => {
              const answered = answers[i] !== undefined;
              const state = answered ? (answers[i] === q.correctIndex ? 'ok' : 'bad') : i === step ? 'current' : '';
              const reachable = answered || i <= answeredCount;
              return (
                <button
                  key={q.id}
                  type="button"
                  className={`step-dot ${state} ${i === step ? 'current' : ''}`}
                  onClick={() => setStep(i)}
                  disabled={!reachable}
                  aria-current={i === step ? 'step' : undefined}
                  aria-label={`Pregunta ${i + 1}${answered ? (answers[i] === q.correctIndex ? ', correcta' : ', incorrecta') : ''}`}
                >
                  {i + 1}
                </button>
              );
            })}
          </nav>
        </div>

        {step < lesson.reviewQuestions.length ? (
          <>
            <div className="small text-muted mb-2">
              Pregunta {step + 1} de {lesson.reviewQuestions.length}
            </div>
            <QuestionCard
              key={lesson.reviewQuestions[step].id}
              idPrefix={lesson.reviewQuestions[step].id}
              question={lesson.reviewQuestions[step]}
              selectedIndex={answers[step] ?? null}
              revealed={answers[step] !== undefined}
              onSelect={(option) => setAnswers((prev) => (prev[step] !== undefined ? prev : { ...prev, [step]: option }))}
              studyLink={{ to: '#section-0', label: 'Vuelve a leer la explicación de la lección' }}
            />
            <div className="d-flex justify-content-between mt-4">
              <Button className="btn-ghost" onClick={() => setStep((s) => s - 1)} disabled={step === 0}>
                <i className="bi bi-arrow-left me-1" aria-hidden="true" /> Anterior
              </Button>
              {answers[step] !== undefined && (
                <Button className="btn-eq px-4" onClick={() => setStep((s) => s + 1)}>
                  {step + 1 < lesson.reviewQuestions.length ? 'Siguiente pregunta' : 'Ver resumen'}
                  <i className="bi bi-arrow-right ms-2" aria-hidden="true" />
                </Button>
              )}
            </div>
          </>
        ) : (
          <div aria-live="polite">
            {completion ? (
              <div className="text-center">
                <div className="display-6 mb-2" aria-hidden="true">{completion.alreadyCompleted ? '📚' : '🎉'}</div>
                <h3 className="h4">{completion.alreadyCompleted ? '¡Buen repaso!' : '¡Lección completada!'}</h3>
                <p className="text-muted">
                  Acertaste {completion.correct} de {completion.total} preguntas.
                  {completion.outcome && ` Ganaste ${completion.outcome.xpGained} XP y ${completion.outcome.coinsGained} monedas.`}
                  {completion.alreadyCompleted && ' Ya habías recibido el XP de esta lección.'}
                </p>
                <div className="d-flex flex-wrap gap-2 justify-content-center">
                  {lesson.nextLessonId && (
                    <Link to={`/lecciones/${lesson.nextLessonId}`} className="btn btn-eq">
                      Siguiente lección <i className="bi bi-arrow-right ms-1" aria-hidden="true" />
                    </Link>
                  )}
                  <Link to={`/biblioteca/${lesson.subject.id}`} className="btn btn-ghost">Volver a {lesson.subject.name}</Link>
                  <Link to="/juegos/quiz" className="btn btn-ghost">Practicar con un quiz</Link>
                </div>
              </div>
            ) : (
              <>
                <h3 className="h5 mb-3">Resumen</h3>
                <ul className="list-unstyled d-grid gap-2 mb-4">
                  {lesson.reviewQuestions.map((q, i) => {
                    const ok = answers[i] === q.correctIndex;
                    return (
                      <li key={q.id} className={`feedback-box ${ok ? 'correct' : 'wrong'}`}>
                        <div className="fw-semibold">
                          <i className={`bi ${ok ? 'bi-check-circle-fill' : 'bi-x-circle-fill'} me-2`} style={{ color: ok ? 'var(--eq-green)' : 'var(--eq-red)' }} aria-hidden="true" />
                          {q.question}
                        </div>
                        {!ok && (
                          <div className="small mt-1">
                            Respuesta correcta: <strong>{q.options[q.correctIndex]}</strong>. {q.explanation}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
                <div className="d-flex flex-wrap gap-2 justify-content-between align-items-center">
                  <Button className="btn-ghost" onClick={() => setStep(lesson.reviewQuestions.length - 1)}>
                    <i className="bi bi-arrow-left me-1" aria-hidden="true" /> Revisar preguntas
                  </Button>
                  <Button className="btn-eq btn-lg px-5" onClick={handleComplete} disabled={submitting || !allAnswered}>
                    <i className="bi bi-check2-circle me-2" aria-hidden="true" />
                    {submitting ? 'Guardando...' : 'Completar lección'}
                  </Button>
                </div>
              </>
            )}
          </div>
        )}
      </section>

      {/* Acceso al tutor para resolver dudas de esta lección */}
      <section className="eq-card p-4 d-flex flex-wrap align-items-center gap-3 mb-4">
        <span className="icon-bubble" style={{ background: 'var(--eq-amber-soft)', color: 'var(--eq-amber)' }} aria-hidden="true">
          <i className="bi bi-chat-dots-fill" />
        </span>
        <div className="flex-grow-1">
          <h2 className="h6 mb-0">¿Te quedó alguna duda?</h2>
          <p className="small text-muted mb-0">Pregúntale al tutor virtual y te lo explica de otra forma.</p>
        </div>
        <Link to="/tutor" state={{ topic: `Tengo dudas sobre la lección "${lesson.title}". ¿Me la puedes explicar de otra forma?` }} className="btn btn-ghost">
          Preguntar al tutor
        </Link>
      </section>

      <div className="d-flex justify-content-between mt-4">
        {lesson.previousLessonId ? (
          <Link to={`/lecciones/${lesson.previousLessonId}`} className="btn btn-ghost">
            <i className="bi bi-arrow-left me-1" aria-hidden="true" /> Anterior
          </Link>
        ) : <span />}
        {lesson.nextLessonId && (
          <Link to={`/lecciones/${lesson.nextLessonId}`} className="btn btn-ghost">
            Siguiente <i className="bi bi-arrow-right ms-1" aria-hidden="true" />
          </Link>
        )}
      </div>
    </article>
  );
}
