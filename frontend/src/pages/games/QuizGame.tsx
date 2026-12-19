import { useState } from 'react';
import { Button, Col, Row } from 'react-bootstrap';
import GameIntro from '../../components/GameIntro';
import GameResultPanel from '../../components/GameResultPanel';
import MistakeReview from '../../components/MistakeReview';
import QuestionRunner from '../../components/QuestionRunner';
import { useApi } from '../../hooks/useApi';
import { useStopwatch } from '../../hooks/useCountdown';
import { useGameSubmit } from '../../hooks/useGameSubmit';
import { getErrorMessage } from '../../services/api';
import { gameService } from '../../services/gameService';
import { subjectService } from '../../services/subjectService';
import type { GameQuestion } from '../../types';

type Phase = 'intro' | 'playing' | 'finished';

/**
 * Quiz educativo: el estudiante elige una materia, responde 8 preguntas
 * y ve la explicación de cada respuesta.
 */
export default function QuizGame() {
  const subjects = useApi(() => subjectService.getSubjects(), []);
  const [subjectId, setSubjectId] = useState<string>('');
  const [phase, setPhase] = useState<Phase>('intro');
  const [loading, setLoading] = useState(false);
  const [startError, setStartError] = useState<string | null>(null);
  const [sessionId, setSessionId] = useState('');
  const [questions, setQuestions] = useState<GameQuestion[]>([]);
  const [answers, setAnswers] = useState<number[]>([]);
  const [round, setRound] = useState(0);
  const stopwatch = useStopwatch();
  const { response, submitting, error, submit, retry, reset } = useGameSubmit('quiz');

  const subjectName = subjects.data?.find((s) => s.id === subjectId)?.name ?? '';

  const start = async () => {
    if (!subjectId) {
      setStartError('Selecciona una materia para comenzar.');
      return;
    }
    setLoading(true);
    setStartError(null);
    reset();
    try {
      const res = await gameService.startGame('quiz', subjectId);
      setSessionId(res.data.sessionId);
      setQuestions(res.data.questions);
      setAnswers([]);
      setRound((r) => r + 1);
      stopwatch.start();
      setPhase('playing');
    } catch (err) {
      setStartError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const finish = (finalAnswers: number[]) => {
    setAnswers(finalAnswers);
    setPhase('finished');
    void submit({ sessionId, answers: finalAnswers, durationSeconds: stopwatch.elapsed() });
  };

  if (phase === 'intro') {
    return (
      <GameIntro
        title="Quiz educativo"
        icon="bi-patch-question-fill"
        color="#10b981"
        description="Elige una materia y responde 8 preguntas. Después de cada respuesta verás la explicación."
        rules={['Sin límite de tiempo: piensa con calma.', '10 XP por acierto.', '25 XP extra si consigues una puntuación perfecta.']}
        onStart={start}
        loading={loading}
        error={startError}
        startDisabled={!subjectId}
      >
        <fieldset className="mb-4">
          <legend className="h6 fw-bold">Selecciona una materia</legend>
          <Row className="g-2">
            {subjects.data?.map((s) => (
              <Col xs={6} md={4} key={s.id}>
                <button
                  type="button"
                  className={`answer-option justify-content-center ${subjectId === s.id ? 'is-correct' : ''}`}
                  onClick={() => {
                    setSubjectId(s.id);
                    setStartError(null);
                  }}
                  aria-pressed={subjectId === s.id}
                >
                  <i className={`bi ${s.icon}`} style={{ color: s.color }} aria-hidden="true" />
                  <span className="small">{s.name}</span>
                </button>
              </Col>
            ))}
          </Row>
        </fieldset>
      </GameIntro>
    );
  }

  if (phase === 'finished') {
    return (
      <GameResultPanel
        title={`Quiz de ${subjectName} terminado`}
        response={response}
        submitting={submitting}
        error={error}
        onPlayAgain={start}
        onRetrySubmit={retry}
        extra={
          <>
            <MistakeReview questions={questions} answers={answers} />
            <Button variant="link" className="mt-2" onClick={() => { reset(); setPhase('intro'); }}>
              Elegir otra materia
            </Button>
          </>
        }
      />
    );
  }

  return <QuestionRunner key={round} questions={questions} label={subjectName} onFinish={finish} />;
}
