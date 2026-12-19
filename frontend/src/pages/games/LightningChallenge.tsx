import { useState } from 'react';
import GameIntro from '../../components/GameIntro';
import GameResultPanel from '../../components/GameResultPanel';
import MistakeReview from '../../components/MistakeReview';
import QuestionRunner from '../../components/QuestionRunner';
import { useStopwatch } from '../../hooks/useCountdown';
import { useGameSubmit } from '../../hooks/useGameSubmit';
import { getErrorMessage } from '../../services/api';
import { gameService } from '../../services/gameService';
import type { GameQuestion } from '../../types';

type Phase = 'intro' | 'playing' | 'finished';

/**
 * Desafío relámpago: diez preguntas mezcladas de todas las materias.
 * Sin límite de tiempo: el estudiante pasa a la siguiente pregunta cuando quiera.
 */
export default function LightningChallenge() {
  const [phase, setPhase] = useState<Phase>('intro');
  const [loading, setLoading] = useState(false);
  const [startError, setStartError] = useState<string | null>(null);
  const [sessionId, setSessionId] = useState('');
  const [questions, setQuestions] = useState<GameQuestion[]>([]);
  const [answers, setAnswers] = useState<number[]>([]);
  const [round, setRound] = useState(0);
  const stopwatch = useStopwatch();
  const { response, submitting, error, submit, retry, reset } = useGameSubmit('relampago');

  const start = async () => {
    setLoading(true);
    setStartError(null);
    reset();
    try {
      const res = await gameService.startGame('relampago');
      setSessionId(res.data.sessionId);
      setQuestions(res.data.questions);
      setAnswers([]);
      setRound((r) => r + 1); // reinicia el componente de preguntas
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
        title="Desafío relámpago"
        icon="bi-lightning-charge-fill"
        color="#d9822b"
        description="Diez preguntas mezcladas de todas las materias. Avanza a tu propio ritmo."
        rules={['10 preguntas de 6 materias.', 'Sin límite de tiempo: pasas a la siguiente cuando estés listo.', 'Si te equivocas verás la respuesta correcta y por qué.', '10 XP por acierto y 20 XP extra si aciertas todas.']}
        onStart={start}
        loading={loading}
        error={startError}
      />
    );
  }

  if (phase === 'finished') {
    return (
      <GameResultPanel
        title="¡Desafío terminado!"
        response={response}
        submitting={submitting}
        error={error}
        onPlayAgain={start}
        onRetrySubmit={retry}
        extra={<MistakeReview questions={questions} answers={answers} />}
      />
    );
  }

  return <QuestionRunner key={round} questions={questions} onFinish={finish} />;
}
