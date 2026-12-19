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
 * Reto matemático: 10 operaciones generadas por el servidor.
 * Sin temporizador; si el estudiante falla, ve la operación resuelta paso a paso.
 */
export default function MathChallenge() {
  const [phase, setPhase] = useState<Phase>('intro');
  const [loading, setLoading] = useState(false);
  const [startError, setStartError] = useState<string | null>(null);
  const [sessionId, setSessionId] = useState('');
  const [questions, setQuestions] = useState<GameQuestion[]>([]);
  const [answers, setAnswers] = useState<number[]>([]);
  const [round, setRound] = useState(0);
  const stopwatch = useStopwatch();
  const { response, submitting, error, submit, retry, reset } = useGameSubmit('matematico');

  const start = async () => {
    setLoading(true);
    setStartError(null);
    reset();
    try {
      const res = await gameService.startGame('matematico');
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
        title="Reto matemático"
        icon="bi-plus-slash-minus"
        color="#2a7fb8"
        description="Sumas, restas, multiplicaciones y divisiones aleatorias. Resuélvelas con calma."
        rules={['10 operaciones generadas al azar.', 'Sin límite de tiempo.', 'Si fallas, verás cómo se resuelve paso a paso.', '8 XP por acierto y 20 XP extra si aciertas todas.']}
        onStart={start}
        loading={loading}
        error={startError}
      />
    );
  }

  if (phase === 'finished') {
    return (
      <GameResultPanel
        title="¡Reto terminado!"
        response={response}
        submitting={submitting}
        error={error}
        onPlayAgain={start}
        onRetrySubmit={retry}
        extra={<MistakeReview questions={questions} answers={answers} />}
      />
    );
  }

  return <QuestionRunner key={round} questions={questions} label="Reto matemático" large onFinish={finish} />;
}
