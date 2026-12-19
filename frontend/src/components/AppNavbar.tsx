import { Container, Dropdown, Nav, Navbar } from 'react-bootstrap';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth, useToast } from '../hooks/useContexts';
import Logo from './Logo';
import UserAvatar from './UserAvatar';

const privateLinks = [
  { to: '/dashboard', label: 'Inicio', icon: 'bi-speedometer2' },
  { to: '/biblioteca', label: 'Biblioteca', icon: 'bi-book' },
  { to: '/juegos', label: 'Juegos', icon: 'bi-controller' },
  { to: '/tutor', label: 'Tutor', icon: 'bi-chat-dots' },
  { to: '/misiones', label: 'Misiones', icon: 'bi-flag' },
  { to: '/recompensas', label: 'Recompensas', icon: 'bi-gift' },
  { to: '/clasificacion', label: 'Clasificación', icon: 'bi-trophy' },
];

/** Barra de navegación. Cambia según si el estudiante inició sesión o no. */
export default function AppNavbar() {
  const { user, logout } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    notify('Cerraste sesión. ¡Vuelve pronto!', 'info');
    navigate('/');
  };

  return (
    <Navbar expand="xl" sticky="top" className="eq-navbar py-2" variant="light" collapseOnSelect>
      <Container fluid="xl">
        <Navbar.Brand as="div">
          <Logo to={user ? '/dashboard' : '/'} />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" aria-label="Abrir menú de navegación" />
        <Navbar.Collapse id="main-nav">
          {user ? (
            <>
              <Nav className="mx-auto gap-1" as="ul">
                {privateLinks.map((link) => (
                  <Nav.Item as="li" key={link.to}>
                    <Nav.Link as={NavLink} to={link.to} eventKey={link.to}>
                      <i className={`bi ${link.icon} me-1 d-xl-none d-xxl-inline`} aria-hidden="true" />
                      {link.label}
                    </Nav.Link>
                  </Nav.Item>
                ))}
              </Nav>
              <div className="d-flex align-items-center gap-2 mt-2 mt-xl-0 flex-nowrap">
                <span className="stat-chip" title="Puntos de experiencia">
                  <i className="bi bi-lightning-charge-fill text-warning" aria-hidden="true" />
                  {user.xp} <span className="visually-hidden">puntos de experiencia</span>
                  <span aria-hidden="true">XP</span>
                </span>
                <span className="stat-chip" title="Monedas">
                  <i className="bi bi-coin" style={{ color: 'var(--eq-gold)' }} aria-hidden="true" />
                  {user.coins} <span className="visually-hidden">monedas</span>
                </span>
                <Dropdown align="end">
                  <Dropdown.Toggle variant="link" className="text-decoration-none text-body d-flex align-items-center gap-2 p-1" id="user-menu" aria-label="Menú de usuario">
                    <UserAvatar icon={user.avatar} frame={user.frame} size={36} />
                    <span className="d-none d-xxl-inline small fw-semibold">Nv. {user.level}</span>
                  </Dropdown.Toggle>
                  <Dropdown.Menu className="a11y-menu">
                    <Dropdown.Header>
                      <div className="fw-semibold text-body">{user.fullName}</div>
                      <div className="small">@{user.username}</div>
                    </Dropdown.Header>
                    <Dropdown.Item as={NavLink} to="/perfil">
                      <i className="bi bi-person-circle me-2" aria-hidden="true" />
                      Mi perfil
                    </Dropdown.Item>
                    <Dropdown.Item as={NavLink} to="/recompensas">
                      <i className="bi bi-gift me-2" aria-hidden="true" />
                      Recompensas
                    </Dropdown.Item>
                    <Dropdown.Divider />
                    <Dropdown.Item as="button" onClick={handleLogout}>
                      <i className="bi bi-box-arrow-right me-2" aria-hidden="true" />
                      Cerrar sesión
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </div>
            </>
          ) : (
            <>
              <Nav className="mx-auto gap-1">
                <Nav.Link href="/#como-funciona">¿Cómo funciona?</Nav.Link>
                <Nav.Link href="/#materias">Materias</Nav.Link>
                <Nav.Link href="/#juegos">Juegos</Nav.Link>
                <Nav.Link href="/#beneficios">Beneficios</Nav.Link>
              </Nav>
              <div className="d-flex gap-2 mt-2 mt-xl-0">
                <NavLink to="/login" className="btn btn-ghost">
                  Iniciar sesión
                </NavLink>
                <NavLink to="/registro" className="btn btn-eq">
                  Crear cuenta
                </NavLink>
              </div>
            </>
          )}
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
