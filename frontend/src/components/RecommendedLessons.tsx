import { Col, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useApi } from '../hooks/useApi';
import { lessonService } from '../services/lessonService';
import type { Recommendation } from '../types';

const kindStyle: Record<Recommendation['kind'], { label: string; icon: string; color: string }> = {
  repaso: { label: 'Repasar', icon: 'bi-arrow-repeat', color: '#c2412d' },
  refuerzo: { label: 'Reforzar', icon: 'bi-bandaid', color: '#d9822b' },
  continuar: { label: 'Continuar', icon: 'bi-play-circle', color: '#1f7a4d' },
  nueva: { label: 'Nueva', icon: 'bi-stars', color: '#2a7fb8' },
};

/**
 * Lecciones recomendadas según los errores y el avance del estudiante.
 * Permite ir directo a lo que más necesita aprender.
 */
export default function RecommendedLessons({ title = 'Recomendado para ti' }: { title?: string }) {
  const { data, loading, error } = useApi(() => lessonService.getRecommended(), []);

  if (loading || error || !data || data.length === 0) return null;

  return (
    <section className="eq-card p-4 mb-4" aria-labelledby="recommended-title">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <h2 id="recommended-title" className="h5 mb-0">
          <i className="bi bi-compass me-2 text-primary" aria-hidden="true" />
          {title}
        </h2>
        <Link to="/tutor" className="small">
          ¿Dudas? Pregunta al tutor →
        </Link>
      </div>
      <Row className="g-3">
        {data.map(({ lesson, kind, reason }) => {
          const style = kindStyle[kind];
          return (
            <Col md={6} xl={3} key={lesson.id}>
              <Link to={`/lecciones/${lesson.id}`} className="eq-card eq-card-hover p-3 h-100 d-flex flex-column text-decoration-none text-reset">
                <span className="small fw-semibold mb-2" style={{ color: style.color }}>
                  <i className={`bi ${style.icon} me-1`} aria-hidden="true" />
                  {style.label}
                </span>
                <span className="fw-semibold mb-1">{lesson.title}</span>
                <span className="small text-muted flex-grow-1">{reason}</span>
                <span className="small text-muted mt-2">
                  <i className="bi bi-clock me-1" aria-hidden="true" />
                  {lesson.estimatedMinutes} min · {lesson.xpReward} XP
                </span>
              </Link>
            </Col>
          );
        })}
      </Row>
    </section>
  );
}
