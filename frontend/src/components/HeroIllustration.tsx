import { ProgressBar } from 'react-bootstrap';

/**
 * Ilustración sencilla del hero: una tarjeta de progreso de estudiante
 * y una pregunta de ejemplo, para mostrar cómo se ve la plataforma.
 */
export default function HeroIllustration() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="eq-card p-4 mb-3 ms-lg-5">
        <div className="d-flex align-items-center gap-3 mb-3">
          <span className="eq-avatar" style={{ width: 48, height: 48, fontSize: 22 }}>
            <i className="bi bi-person-fill" />
          </span>
          <div>
            <div className="fw-bold">Nivel 3 · Aprendiz</div>
            <div className="small text-muted">Racha de 5 días 🔥</div>
          </div>
          <span className="stat-chip ms-auto">
            <i className="bi bi-lightning-charge-fill text-warning" /> 420 XP
          </span>
        </div>
        <ProgressBar now={68} style={{ height: 8 }} />
        <div className="d-flex justify-content-between small text-muted mt-1">
          <span>Aprendiz</span>
          <span>180 XP para Estratega</span>
        </div>
      </div>

      <div className="eq-card p-4 me-lg-5">
        <div className="small text-muted mb-2">
          <i className="bi bi-calculator me-1" /> Matemáticas · Pregunta 3 de 8
        </div>
        <div className="fw-bold mb-3">¿Cuánto es 3/4 + 1/4?</div>
        <div className="d-grid gap-2">
          <div className="answer-option py-2">
            <span className="option-key">A</span> 4/8
          </div>
          <div className="answer-option is-correct py-2">
            <span className="option-key">B</span> 1 <i className="bi bi-check-circle-fill ms-auto" style={{ color: 'var(--eq-green)' }} />
          </div>
        </div>
      </div>
    </div>
  );
}
