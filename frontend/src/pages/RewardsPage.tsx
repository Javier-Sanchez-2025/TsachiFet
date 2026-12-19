import { useState } from 'react';
import { Badge, Button, Col, Row } from 'react-bootstrap';
import BadgeGrid from '../components/BadgeGrid';
import { ErrorState, Loader, PageHeader } from '../components/Feedback';
import LevelProgress from '../components/LevelProgress';
import { useApi } from '../hooks/useApi';
import { useAuth, useToast } from '../hooks/useContexts';
import { getErrorMessage } from '../services/api';
import { rewardService } from '../services/rewardService';
import type { Reward } from '../types';

const typeLabel: Record<Reward['type'], string> = { avatar: 'Avatar', title: 'Título', frame: 'Marco' };

/** Niveles, insignias y tienda de recompensas canjeables con monedas. */
export default function RewardsPage() {
  const { user, setUser } = useAuth();
  const { notify } = useToast();
  const { data, loading, error, reload } = useApi(() => rewardService.getRewards(), []);
  const [busyId, setBusyId] = useState<string | null>(null);

  const redeem = async (reward: Reward) => {
    setBusyId(reward.id);
    try {
      const res = await rewardService.redeem(reward.id);
      setUser(res.data.user);
      notify(res.message, 'success', res.data.newlyRedeemed ? '¡Recompensa canjeada!' : 'Equipado', reward.icon);
      await reload();
    } catch (err) {
      notify(getErrorMessage(err), 'danger');
    } finally {
      setBusyId(null);
    }
  };

  if (loading && !data) return <Loader text="Cargando recompensas..." />;
  if (error || !data || !user) return <ErrorState message={error ?? 'No se pudieron cargar las recompensas.'} onRetry={reload} />;

  return (
    <>
      <PageHeader
        title="Niveles y recompensas"
        subtitle="Gana XP para subir de nivel y usa tus monedas para personalizar tu perfil."
        icon="bi-gift-fill"
        actions={
          <span className="stat-chip fs-6">
            <i className="bi bi-coin" style={{ color: 'var(--eq-gold)' }} aria-hidden="true" /> {data.coins} monedas
          </span>
        }
      />

      {/* Niveles */}
      <section className="eq-card p-4 mb-4" aria-labelledby="levels-title">
        <h2 id="levels-title" className="h5 fw-bold mb-3">Tu nivel</h2>
        <LevelProgress user={user} />
        <ol className="list-unstyled d-flex flex-wrap gap-2 mt-4 mb-0">
          {data.levels.map((lvl) => {
            const reached = user.level >= lvl.level;
            return (
              <li key={lvl.level} className={`stat-chip ${reached ? '' : 'opacity-50'}`} style={user.level === lvl.level ? { borderColor: 'var(--eq-blue-light)' } : undefined}>
                <i className={`bi ${reached ? 'bi-unlock-fill text-success' : 'bi-lock-fill'}`} aria-hidden="true" />
                Nivel {lvl.level}: {lvl.name} <span className="text-muted small">({lvl.minXp} XP)</span>
                <span className="visually-hidden">{reached ? 'alcanzado' : 'bloqueado'}</span>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Tienda */}
      <section className="mb-4" aria-labelledby="shop-title">
        <h2 id="shop-title" className="h5 fw-bold mb-3">Recompensas desbloqueables</h2>
        <Row className="g-3">
          {data.rewards.map((reward) => {
            const canRedeem = reward.unlocked && reward.affordable;
            return (
              <Col sm={6} lg={4} xl={3} key={reward.id}>
                <article className={`eq-card eq-card-hover p-3 h-100 d-flex flex-column text-center ${!reward.unlocked ? 'opacity-75' : ''}`}>
                  <div className="d-flex justify-content-between">
                    <Badge bg="light" text="dark" className="border">{typeLabel[reward.type]}</Badge>
                    {reward.equipped && <Badge bg="success">Equipado</Badge>}
                  </div>
                  <span className="icon-bubble icon-bubble-lg mx-auto my-3" style={{ background: 'var(--eq-gradient-soft)', color: 'var(--eq-purple-light)' }} aria-hidden="true">
                    <i className={`bi ${reward.unlocked ? reward.icon : 'bi-lock-fill'}`} />
                  </span>
                  <h3 className="h6 fw-bold">{reward.name}</h3>
                  <p className="small text-muted flex-grow-1">{reward.description}</p>
                  {!reward.unlocked && <p className="small text-warning mb-2">Requiere nivel {reward.requiredLevel}</p>}
                  {reward.redeemed ? (
                    <Button className="btn-ghost w-100" onClick={() => redeem(reward)} disabled={reward.equipped || busyId === reward.id}>
                      {reward.equipped ? 'En uso' : 'Equipar'}
                    </Button>
                  ) : (
                    <Button className="btn-eq w-100" onClick={() => redeem(reward)} disabled={!canRedeem || busyId === reward.id} aria-label={`Canjear ${reward.name} por ${reward.cost} monedas`}>
                      <i className="bi bi-coin me-1" aria-hidden="true" />
                      {busyId === reward.id ? 'Canjeando...' : `Canjear · ${reward.cost}`}
                    </Button>
                  )}
                  {reward.unlocked && !reward.redeemed && !reward.affordable && (
                    <span className="small text-muted mt-2">Te faltan {reward.cost - data.coins} monedas</span>
                  )}
                </article>
              </Col>
            );
          })}
        </Row>
      </section>

      {/* Insignias */}
      <section className="eq-card p-4" aria-labelledby="all-badges-title">
        <h2 id="all-badges-title" className="h5 fw-bold mb-3">
          Insignias ({data.badges.filter((b) => b.earned).length}/{data.badges.length})
        </h2>
        <BadgeGrid badges={data.badges} />
      </section>
    </>
  );
}
