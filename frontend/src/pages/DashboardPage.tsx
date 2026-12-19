import { useEffect } from 'react';
import { Col, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import ActivityList from '../components/ActivityList';
import BadgeGrid from '../components/BadgeGrid';
import { ErrorState, Loader } from '../components/Feedback';
import LevelProgress from '../components/LevelProgress';
import MissionCard from '../components/MissionCard';
import RecommendedLessons from '../components/RecommendedLessons';
import StatCard from '../components/StatCard';
import UserAvatar from '../components/UserAvatar';
import { useApi } from '../hooks/useApi';
import { useAuth } from '../hooks/useContexts';
import { gameService } from '../services/gameService';
import { missionService } from '../services/missionService';
import { rewardService } from '../services/rewardService';
import { subjectService } from '../services/subjectService';

/** Saludo según la hora del día. */
const greeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Buenos días';
  if (hour < 19) return 'Buenas tardes';
  return 'Buenas noches';
};

/** Panel principal del estudiante. Todos los datos provienen del backend. */
export default function DashboardPage() {
  const { user, refreshUser } = useAuth();
  const missions = useApi(() => missionService.getMissions(), []);
  const subjects = useApi(() => subjectService.getSubjects(), []);
  const games = useApi(() => gameService.getGames(), []);
  const rewards = useApi(() => rewardService.getRewards(), []);

  // Al abrir el dashboard sincronizamos XP, monedas y racha con el servidor.
  useEffect(() => {
    void refreshUser().catch(() => undefined);
  }, [refreshUser]);

  if (!user) return <Loader />;

  const pendingMissions = (missions.data ?? []).filter((m) => m.status !== 'reclamada').slice(0, 4);
  const readyToClaim = (missions.data ?? []).filter((m) => m.status === 'completada').length;
  const earnedBadges = (rewards.data?.badges ?? []).filter((b) => b.earned);

  return (
    <>
      {/* Bienvenida + progreso de nivel */}
      <section className="welcome-banner p-4 p-md-5 mb-4" aria-labelledby="welcome-title">
        <Row className="align-items-center g-4">
          <Col md={8}>
            <div className="d-flex align-items-center gap-3 mb-3">
              <UserAvatar icon={user.avatar} frame={user.frame} size={64} />
              <div>
                <h1 id="welcome-title" className="h3 fw-bold mb-0">
                  {greeting()}, {user.fullName.split(' ')[0]} 👋
                </h1>
                <span className="opacity-75">{user.title} · Nivel {user.level}</span>
              </div>
            </div>
            <LevelProgress user={user} light />
          </Col>
          <Col md={4} className="text-md-end">
            <div className="display-6 fw-bold font-heading">🔥 {user.streak}</div>
            <div className="opacity-75">{user.streak === 1 ? 'día de racha' : 'días de racha'}</div>
            <Link to="/biblioteca" className="btn btn-light text-primary fw-bold mt-3">
              Continuar aprendiendo <i className="bi bi-arrow-right" aria-hidden="true" />
            </Link>
          </Col>
        </Row>
      </section>

      {/* Lecciones recomendadas según errores y avance */}
      <RecommendedLessons />

      {/* Indicadores */}
      <Row className="g-3 mb-4">
        <Col xs={6} lg={3}>
          <StatCard icon="bi-bar-chart-steps" label="Nivel actual" value={user.level} color="#22d3ee" hint={user.levelName} />
        </Col>
        <Col xs={6} lg={3}>
          <StatCard icon="bi-lightning-charge-fill" label="Puntos XP" value={user.xp} color="#fbbf24" />
        </Col>
        <Col xs={6} lg={3}>
          <StatCard icon="bi-coin" label="Monedas" value={user.coins} color="#f59e0b" hint="Canjéalas en Recompensas" />
        </Col>
        <Col xs={6} lg={3}>
          <StatCard icon="bi-fire" label="Racha" value={`${user.streak} d`} color="#f97316" hint={`Mejor: ${user.bestStreak} días`} />
        </Col>
      </Row>

      <Row className="g-4">
        <Col lg={8}>
          {/* Misiones */}
          <section className="eq-card p-4 mb-4" aria-labelledby="missions-title">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h2 id="missions-title" className="h5 fw-bold mb-0">
                <i className="bi bi-flag-fill me-2 text-success" aria-hidden="true" />
                Misiones pendientes
              </h2>
              <Link to="/misiones" className="small">
                {readyToClaim > 0 ? `${readyToClaim} por reclamar →` : 'Ver todas →'}
              </Link>
            </div>
            {missions.loading && <Loader />}
            {missions.error && <ErrorState message={missions.error} onRetry={missions.reload} />}
            <Row className="g-3">
              {pendingMissions.map((m) => (
                <Col md={6} key={m.id}>
                  <MissionCard mission={m} compact />
                </Col>
              ))}
              {!missions.loading && pendingMissions.length === 0 && <p className="text-muted mb-0">¡Completaste todas las misiones disponibles! 🎉</p>}
            </Row>
          </section>

          {/* Accesos rápidos */}
          <section className="eq-card p-4 mb-4" aria-labelledby="quick-title">
            <h2 id="quick-title" className="h5 fw-bold mb-3">
              <i className="bi bi-grid-fill me-2 text-primary" aria-hidden="true" />
              Accesos rápidos
            </h2>
            <h3 className="h6 text-muted mb-2">Materias</h3>
            <Row className="g-2 mb-3">
              {(subjects.data ?? []).map((s) => (
                <Col xs={6} md={4} key={s.id}>
                  <Link to={`/biblioteca/${s.id}`} className="eq-card eq-card-hover p-2 d-flex align-items-center gap-2 text-decoration-none text-reset">
                    <span className="icon-bubble icon-bubble-sm" style={{ background: `${s.color}22`, color: s.color }} aria-hidden="true">
                      <i className={`bi ${s.icon}`} />
                    </span>
                    <span className="small fw-semibold text-truncate">{s.name}</span>
                    <span className="small text-muted ms-auto">{s.progress}%</span>
                  </Link>
                </Col>
              ))}
            </Row>
            <h3 className="h6 text-muted mb-2">Juegos</h3>
            <Row className="g-2">
              {(games.data ?? []).map((g) => (
                <Col xs={6} md={3} key={g.id}>
                  <Link to={`/juegos/${g.id}`} className="eq-card eq-card-hover p-3 d-block text-center text-decoration-none text-reset h-100">
                    <i className={`bi ${g.icon} fs-3`} style={{ color: g.color }} aria-hidden="true" />
                    <div className="small fw-semibold mt-1">{g.name}</div>
                  </Link>
                </Col>
              ))}
            </Row>
          </section>
        </Col>

        <Col lg={4}>
          <section className="eq-card p-4 mb-4" aria-labelledby="activity-title">
            <h2 id="activity-title" className="h5 fw-bold mb-3">
              <i className="bi bi-clock-history me-2 text-info" aria-hidden="true" />
              Últimas actividades
            </h2>
            <ActivityList activities={user.recentActivities.slice(0, 6)} />
          </section>

          <section className="eq-card p-4" aria-labelledby="badges-title">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h2 id="badges-title" className="h5 fw-bold mb-0">
                <i className="bi bi-award-fill me-2 text-warning" aria-hidden="true" />
                Insignias ({earnedBadges.length})
              </h2>
              <Link to="/recompensas" className="small">
                Ver todas →
              </Link>
            </div>
            {earnedBadges.length > 0 ? (
              <BadgeGrid badges={earnedBadges} compact />
            ) : (
              <p className="text-muted mb-0">Completa tu primera lección para ganar una insignia.</p>
            )}
          </section>
        </Col>
      </Row>
    </>
  );
}
