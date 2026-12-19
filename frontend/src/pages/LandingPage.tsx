import { Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import HeroIllustration from '../components/HeroIllustration';
import { useApi } from '../hooks/useApi';
import { useAuth } from '../hooks/useContexts';
import { gameService } from '../services/gameService';
import { subjectService } from '../services/subjectService';

const steps = [
  { icon: 'bi-person-plus', title: 'Crea tu cuenta', text: 'Regístrate gratis y obtén tu perfil de estudiante con nivel, XP y monedas.' },
  { icon: 'bi-book', title: 'Aprende con lecciones', text: 'Explora seis materias con explicaciones claras, ejemplos y preguntas de repaso.' },
  { icon: 'bi-controller', title: 'Juega y practica', text: 'Pon a prueba lo aprendido con cuatro videojuegos educativos contra el reloj.' },
  { icon: 'bi-trophy', title: 'Sube de nivel', text: 'Completa misiones, gana insignias, canjea recompensas y escala en la clasificación.' },
];

const benefits = [
  { icon: 'bi-emoji-smile', color: '#d9822b', title: 'Aprender es divertido', text: 'La mecánica de juego convierte el estudio en un reto que da ganas de continuar.' },
  { icon: 'bi-graph-up-arrow', color: '#1f7a4d', title: 'Progreso visible', text: 'Barras de nivel, estadísticas y rachas muestran cuánto has avanzado.' },
  { icon: 'bi-universal-access', color: '#2a8c8c', title: 'Accesible para todos', text: 'Texto ajustable, alto contraste, lectura en voz alta y navegación por teclado.' },
  { icon: 'bi-phone', color: '#8a5a9e', title: 'En cualquier dispositivo', text: 'Funciona en computadoras, tablets y celulares sin instalar nada.' },
  { icon: 'bi-bullseye', color: '#b5523b', title: 'Metas diarias', text: 'Las misiones diarias y semanales crean el hábito de aprender un poco cada día.' },
  { icon: 'bi-chat-dots', color: '#2a7fb8', title: 'Tutor virtual', text: 'Conversa con un tutor que te explica tus dudas paso a paso y te recomienda lecciones.' },
];

/** Página de inicio pública de EduQuest. */
export default function LandingPage() {
  const { isAuthenticated } = useAuth();
  const subjects = useApi(() => subjectService.getSubjects(), []);
  const games = useApi(() => gameService.getGames(), []);
  const ctaTarget = isAuthenticated ? '/dashboard' : '/registro';

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <Container fluid="xl">
          <Row className="align-items-center g-5">
            <Col lg={6}>
              <span className="hero-badge mb-4">
                <i className="bi bi-stars" aria-hidden="true" /> Plataforma educativa gamificada
              </span>
              <h1 className="mt-3 mb-4">
                Aprende, juega y <span className="text-gradient">supera tus límites</span>
              </h1>
              <p className="lead text-muted mb-4" style={{ maxWidth: 560 }}>
                EduQuest convierte tus materias del colegio en una aventura: lecciones interactivas, videojuegos educativos, misiones,
                niveles, recompensas e insignias.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Link to={ctaTarget} className="btn btn-eq btn-lg px-4">
                  <i className="bi bi-rocket-takeoff me-2" aria-hidden="true" />
                  Comenzar ahora
                </Link>
                <a href="#como-funciona" className="btn btn-ghost btn-lg px-4">
                  ¿Cómo funciona?
                </a>
              </div>
              <div className="d-flex flex-wrap gap-4 mt-5 text-muted small">
                <span><i className="bi bi-book me-1 text-primary" aria-hidden="true" /> 6 materias</span>
                <span><i className="bi bi-joystick me-1 text-primary" aria-hidden="true" /> 4 videojuegos</span>
                <span><i className="bi bi-award me-1 text-primary" aria-hidden="true" /> 8 insignias</span>
                <span><i className="bi bi-chat-dots me-1 text-primary" aria-hidden="true" /> Tutor virtual</span>
              </div>
            </Col>
            <Col lg={6}>
              <HeroIllustration />
            </Col>
          </Row>
        </Container>
      </section>

      {/* CÓMO FUNCIONA */}
      <section id="como-funciona" className="section section-alt">
        <Container fluid="xl">
          <div className="text-center mb-5">
            <div className="section-kicker mb-2">Paso a paso</div>
            <h2 className="section-title">¿Cómo funciona?</h2>
          </div>
          <Row className="g-4">
            {steps.map((step, i) => (
              <Col md={6} lg={3} key={step.title}>
                <div className="eq-card eq-card-hover p-4 h-100">
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <span className="step-number">{i + 1}</span>
                    <i className={`bi ${step.icon} fs-3`} style={{ color: 'var(--eq-purple-light)' }} aria-hidden="true" />
                  </div>
                  <h3 className="h5 fw-bold">{step.title}</h3>
                  <p className="text-muted mb-0">{step.text}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* MATERIAS */}
      <section id="materias" className="section">
        <Container fluid="xl">
          <div className="text-center mb-5">
            <div className="section-kicker mb-2">Biblioteca educativa</div>
            <h2 className="section-title">Seis materias para explorar</h2>
            <p className="text-muted">Contenido organizado por lecciones, con ejemplos y preguntas de repaso.</p>
          </div>
          <Row className="g-4">
            {(subjects.data ?? []).map((s) => (
              <Col sm={6} lg={4} key={s.id}>
                <div className="eq-card eq-card-hover p-4 h-100">
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <span className="icon-bubble" style={{ background: `${s.color}22`, color: s.color }} aria-hidden="true">
                      <i className={`bi ${s.icon}`} />
                    </span>
                    <div>
                      <h3 className="h5 fw-bold mb-0">{s.name}</h3>
                      <span className="small text-muted">
                        {s.lessonCount} lecciones · {s.difficulty}
                      </span>
                    </div>
                  </div>
                  <p className="text-muted mb-0">{s.description}</p>
                </div>
              </Col>
            ))}
            {subjects.error && <p className="text-center text-muted">Inicia el backend para ver las materias.</p>}
          </Row>
        </Container>
      </section>

      {/* JUEGOS */}
      <section id="juegos" className="section section-alt">
        <Container fluid="xl">
          <div className="text-center mb-5">
            <div className="section-kicker mb-2">Videojuegos educativos</div>
            <h2 className="section-title">Aprende jugando</h2>
          </div>
          <Row className="g-4">
            {(games.data ?? []).map((g) => (
              <Col md={6} lg={3} key={g.id}>
                <div className="eq-card eq-card-hover p-4 h-100 text-center">
                  <span className="icon-bubble icon-bubble-lg mb-3" style={{ background: `${g.color}22`, color: g.color }} aria-hidden="true">
                    <i className={`bi ${g.icon}`} />
                  </span>
                  <h3 className="h5 fw-bold">{g.name}</h3>
                  <p className="text-muted small">{g.description}</p>
                  <span className="badge rounded-pill text-bg-light border">Hasta {g.maxXp} XP</span>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* BENEFICIOS */}
      <section id="beneficios" className="section">
        <Container fluid="xl">
          <div className="text-center mb-5">
            <div className="section-kicker mb-2">Beneficios</div>
            <h2 className="section-title">¿Por qué EduQuest?</h2>
          </div>
          <Row className="g-4">
            {benefits.map((b) => (
              <Col md={6} lg={4} key={b.title}>
                <div className="d-flex gap-3">
                  <span className="icon-bubble" style={{ background: `${b.color}22`, color: b.color }} aria-hidden="true">
                    <i className={`bi ${b.icon}`} />
                  </span>
                  <div>
                    <h3 className="h6 fw-bold mb-1">{b.title}</h3>
                    <p className="text-muted mb-0">{b.text}</p>
                  </div>
                </div>
              </Col>
            ))}
          </Row>

          <div className="welcome-banner p-4 p-md-5 mt-5 text-center">
            <h2 className="fw-bold mb-3">¿Listo para tu primera misión?</h2>
            <p className="mb-4 opacity-75">Crea tu cuenta en segundos o prueba con el usuario demo.</p>
            <Link to={ctaTarget} className="btn btn-light btn-lg px-4 fw-bold text-primary">
              Comenzar ahora <i className="bi bi-arrow-right ms-1" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
