import { Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Logo from './Logo';

/** Pie de página con información del proyecto. */
export default function Footer() {
  return (
    <footer className="eq-footer pt-5 pb-4 mt-5">
      <Container fluid="xl">
        <Row className="g-4">
          <Col md={5}>
            <Logo />
            <p className="text-muted mt-3 mb-0" style={{ maxWidth: 380 }}>
              Plataforma educativa gamificada para estudiantes de colegio. Aprende, juega y supera tus límites.
            </p>
          </Col>
          <Col xs={6} md={3}>
            <h2 className="h6 fw-bold">Plataforma</h2>
            <ul className="list-unstyled small d-grid gap-2 mb-0">
              <li><Link to="/biblioteca">Biblioteca</Link></li>
              <li><Link to="/juegos">Videojuegos</Link></li>
              <li><Link to="/misiones">Misiones</Link></li>
              <li><Link to="/clasificacion">Clasificación</Link></li>
            </ul>
          </Col>
          <Col xs={6} md={4}>
            <h2 className="h6 fw-bold">Proyecto</h2>
            <ul className="list-unstyled small d-grid gap-2 mb-0 text-muted">
              <li><i className="bi bi-trophy me-2" aria-hidden="true" />Presentado en TsachiTech Fest 2026</li>
              <li><i className="bi bi-code-slash me-2" aria-hidden="true" />React · TypeScript · Express</li>
              <li><i className="bi bi-chat-dots me-2" aria-hidden="true" />Tutor virtual con la API de NVIDIA</li>
            </ul>
          </Col>
        </Row>
        <hr className="my-4" style={{ borderColor: 'var(--eq-border)' }} />
        <p className="small text-muted text-center mb-0">© 2026 EduQuest · Proyecto estudiantil de hackathon.</p>
      </Container>
    </footer>
  );
}
