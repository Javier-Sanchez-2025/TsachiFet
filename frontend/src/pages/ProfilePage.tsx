import { useEffect, useState, type FormEvent } from 'react';
import { Alert, Button, Col, Form, ProgressBar, Row } from 'react-bootstrap';
import BadgeGrid from '../components/BadgeGrid';
import { ErrorState, Loader } from '../components/Feedback';
import LevelProgress from '../components/LevelProgress';
import StatCard from '../components/StatCard';
import UserAvatar from '../components/UserAvatar';
import { useApi } from '../hooks/useApi';
import { useAuth, useToast } from '../hooks/useContexts';
import { ApiError, getErrorMessage } from '../services/api';
import { rewardService } from '../services/rewardService';
import { statsService } from '../services/statsService';
import { userService, type ProfileUpdate } from '../services/userService';

const weekday = (iso: string) => new Date(`${iso}T00:00:00`).toLocaleDateString('es-ES', { weekday: 'short' });

/** Perfil del estudiante: datos, edición y estadísticas de aprendizaje. */
export default function ProfilePage() {
  const { user, setUser } = useAuth();
  const { notify } = useToast();
  const stats = useApi(() => statsService.getStats(), []);
  const rewards = useApi(() => rewardService.getRewards(), []);

  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ fullName: '', username: '', email: '', bio: '', currentPassword: '', newPassword: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  // Rellenar el formulario con los datos actuales al abrir la edición.
  useEffect(() => {
    if (user && editing) {
      setForm({ fullName: user.fullName, username: user.username, email: user.email, bio: user.bio, currentPassword: '', newPassword: '' });
      setErrors({});
      setFormError(null);
    }
  }, [editing, user]);

  if (!user) return <Loader />;

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    const clientErrors: Record<string, string> = {};
    if (form.fullName.trim().length < 3) clientErrors.fullName = 'El nombre debe tener al menos 3 caracteres.';
    if (!/^[a-zA-Z0-9_.]{3,20}$/.test(form.username.trim())) clientErrors.username = 'Usa entre 3 y 20 caracteres: letras, números, punto o guion bajo.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) clientErrors.email = 'Ingresa un correo electrónico válido.';
    if (form.bio.length > 160) clientErrors.bio = 'Máximo 160 caracteres.';
    if (form.newPassword && (form.newPassword.length < 8 || !/[A-Za-z]/.test(form.newPassword) || !/\d/.test(form.newPassword))) {
      clientErrors.newPassword = 'Mínimo 8 caracteres, con letras y números.';
    }
    if (form.newPassword && !form.currentPassword) clientErrors.currentPassword = 'Ingresa tu contraseña actual.';
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length > 0) return;

    // Solo enviamos los campos que cambiaron.
    const payload: ProfileUpdate = {};
    if (form.fullName.trim() !== user.fullName) payload.fullName = form.fullName.trim();
    if (form.username.trim() !== user.username) payload.username = form.username.trim();
    if (form.email.trim().toLowerCase() !== user.email) payload.email = form.email.trim();
    if (form.bio.trim() !== user.bio) payload.bio = form.bio.trim();
    if (form.newPassword) {
      payload.newPassword = form.newPassword;
      payload.currentPassword = form.currentPassword;
    }
    if (Object.keys(payload).length === 0) {
      setEditing(false);
      return;
    }

    setSaving(true);
    setFormError(null);
    try {
      const res = await userService.updateProfile(payload);
      setUser(res.data);
      notify(res.message, 'success');
      setEditing(false);
    } catch (err) {
      if (err instanceof ApiError && err.errors) setErrors(err.errors);
      setFormError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const field = (name: keyof typeof form, label: string, type = 'text', autoComplete?: string) => (
    <Form.Group controlId={`profile-${name}`}>
      <Form.Label>{label}</Form.Label>
      <Form.Control
        type={type}
        value={form[name]}
        autoComplete={autoComplete}
        onChange={(e) => setForm((f) => ({ ...f, [name]: e.target.value }))}
        isInvalid={!!errors[name]}
      />
      <Form.Control.Feedback type="invalid">{errors[name]}</Form.Control.Feedback>
    </Form.Group>
  );

  const maxDayXp = Math.max(1, ...(stats.data?.xpByDay.map((d) => d.xp) ?? [1]));

  return (
    <>
      {/* Encabezado del perfil */}
      <section className="eq-card p-4 p-md-5 mb-4">
        <Row className="g-4 align-items-center">
          <Col md="auto" className="text-center">
            <UserAvatar icon={user.avatar} frame={user.frame} size={104} label={`Avatar de ${user.fullName}`} />
          </Col>
          <Col>
            <h1 className="h3 fw-bold mb-0">{user.fullName}</h1>
            <div className="text-muted mb-2">
              @{user.username} · {user.email}
            </div>
            <span className="badge rounded-pill" style={{ background: 'var(--eq-gradient)' }}>
              <i className="bi bi-patch-check-fill me-1" aria-hidden="true" />
              {user.title}
            </span>
            {user.bio && <p className="mt-3 mb-0">{user.bio}</p>}
            <div className="mt-3" style={{ maxWidth: 520 }}>
              <LevelProgress user={user} />
            </div>
          </Col>
          <Col md="auto">
            <Button className={editing ? 'btn-ghost' : 'btn-eq'} onClick={() => setEditing((v) => !v)} aria-expanded={editing} aria-controls="profile-form">
              <i className={`bi ${editing ? 'bi-x-lg' : 'bi-pencil-square'} me-2`} aria-hidden="true" />
              {editing ? 'Cancelar' : 'Editar perfil'}
            </Button>
          </Col>
        </Row>

        {editing && (
          <Form id="profile-form" noValidate onSubmit={handleSave} className="mt-4 pt-4 border-top" style={{ borderColor: 'var(--eq-border)' }}>
            {formError && <Alert variant="danger">{formError}</Alert>}
            <Row className="g-3">
              <Col md={6}>{field('fullName', 'Nombre completo', 'text', 'name')}</Col>
              <Col md={6}>{field('username', 'Nombre de usuario', 'text', 'username')}</Col>
              <Col md={6}>{field('email', 'Correo electrónico', 'email', 'email')}</Col>
              <Col md={6}>
                <Form.Group controlId="profile-bio">
                  <Form.Label>Biografía corta</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={1}
                    maxLength={160}
                    value={form.bio}
                    onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))}
                    isInvalid={!!errors.bio}
                  />
                  <Form.Text className="text-muted">{form.bio.length}/160</Form.Text>
                  <Form.Control.Feedback type="invalid">{errors.bio}</Form.Control.Feedback>
                </Form.Group>
              </Col>
              <Col xs={12}>
                <h2 className="h6 fw-bold mt-2 mb-0">Cambiar contraseña (opcional)</h2>
              </Col>
              <Col md={6}>{field('currentPassword', 'Contraseña actual', 'password', 'current-password')}</Col>
              <Col md={6}>{field('newPassword', 'Nueva contraseña', 'password', 'new-password')}</Col>
            </Row>
            <Button type="submit" className="btn-eq mt-4 px-4" disabled={saving}>
              <i className="bi bi-save me-2" aria-hidden="true" />
              {saving ? 'Guardando...' : 'Guardar cambios'}
            </Button>
          </Form>
        )}
      </section>

      {/* Estadísticas */}
      <h2 className="h4 fw-bold mb-3">Estadísticas de aprendizaje</h2>
      {stats.loading && <Loader text="Calculando estadísticas..." />}
      {stats.error && <ErrorState message={stats.error} onRetry={stats.reload} />}
      {stats.data && (
        <>
          <Row className="g-3 mb-4">
            <Col xs={6} lg={3}><StatCard icon="bi-lightning-charge-fill" label="XP total" value={stats.data.totals.xp} color="#fbbf24" /></Col>
            <Col xs={6} lg={3}><StatCard icon="bi-coin" label="Monedas" value={stats.data.totals.coins} color="#f59e0b" /></Col>
            <Col xs={6} lg={3}><StatCard icon="bi-journal-check" label="Lecciones" value={`${stats.data.totals.lessonsCompleted}/${stats.data.totals.lessonsAvailable}`} color="#3b82f6" /></Col>
            <Col xs={6} lg={3}><StatCard icon="bi-controller" label="Juegos realizados" value={stats.data.totals.gamesPlayed} color="#8b5cf6" /></Col>
            <Col xs={6} lg={3}><StatCard icon="bi-bullseye" label="Precisión" value={`${stats.data.totals.accuracy}%`} color="#34d399" hint={`${stats.data.totals.correctAnswers}/${stats.data.totals.totalAnswers} respuestas`} /></Col>
            <Col xs={6} lg={3}><StatCard icon="bi-flag-fill" label="Misiones" value={stats.data.totals.missionsCompleted} color="#10b981" /></Col>
            <Col xs={6} lg={3}><StatCard icon="bi-fire" label="Mejor racha" value={`${stats.data.totals.bestStreak} d`} color="#f97316" /></Col>
            <Col xs={6} lg={3}><StatCard icon="bi-trophy-fill" label="Clasificación" value={`#${stats.data.totals.ranking}`} color="#22d3ee" hint={`de ${stats.data.totals.totalStudents} estudiantes`} /></Col>
          </Row>

          <Row className="g-4 mb-4">
            <Col lg={5}>
              <section className="eq-card p-4 h-100" aria-labelledby="xp-week-title">
                <h3 id="xp-week-title" className="h6 fw-bold mb-3">XP de los últimos 7 días</h3>
                <div className="mini-chart" role="img" aria-label={`XP por día: ${stats.data.xpByDay.map((d) => `${weekday(d.date)} ${d.xp}`).join(', ')}`}>
                  {stats.data.xpByDay.map((d) => (
                    <div key={d.date} className="d-flex flex-column align-items-center flex-fill h-100 justify-content-end">
                      <span className="small text-muted mb-1">{d.xp}</span>
                      <div className="mini-chart-bar w-100" style={{ height: `${Math.round((d.xp / maxDayXp) * 160)}px` }} />
                      <span className="small text-muted mt-1">{weekday(d.date)}</span>
                    </div>
                  ))}
                </div>
              </section>
            </Col>
            <Col lg={7}>
              <section className="eq-card p-4 h-100" aria-labelledby="by-subject-title">
                <h3 id="by-subject-title" className="h6 fw-bold mb-3">Progreso por materia</h3>
                <div className="d-grid gap-3">
                  {stats.data.bySubject.map((s) => (
                    <div key={s.subjectId}>
                      <div className="d-flex justify-content-between small mb-1">
                        <span><i className={`bi ${s.icon} me-2`} style={{ color: s.color }} aria-hidden="true" />{s.name}</span>
                        <span className="text-muted">{s.completed}/{s.total}</span>
                      </div>
                      <ProgressBar aria-label={`${s.name}: ${s.percent}%`} style={{ height: 8 }}>
                        <ProgressBar now={s.percent} style={{ background: s.color }} />
                      </ProgressBar>
                    </div>
                  ))}
                </div>
              </section>
            </Col>
          </Row>

          <section className="eq-card p-4 mb-4" aria-labelledby="by-game-title">
            <h3 id="by-game-title" className="h6 fw-bold mb-3">Rendimiento en juegos</h3>
            <Row className="g-3">
              {stats.data.byGame.map((g) => (
                <Col sm={6} lg={3} key={g.gameId}>
                  <div className="p-3 rounded-3 h-100" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--eq-border)' }}>
                    <div className="fw-semibold mb-2"><i className={`bi ${g.icon} me-2`} style={{ color: g.color }} aria-hidden="true" />{g.name}</div>
                    <div className="small text-muted">Partidas: <strong className="text-body">{g.played}</strong></div>
                    <div className="small text-muted">Mejor puntuación: <strong className="text-body">{g.bestScore}%</strong></div>
                    <div className="small text-muted">Promedio: <strong className="text-body">{g.averageScore}%</strong></div>
                    <div className="small text-muted">XP ganado: <strong className="text-body">{g.totalXp}</strong></div>
                  </div>
                </Col>
              ))}
            </Row>
          </section>
        </>
      )}

      {rewards.data && (
        <section className="eq-card p-4" aria-labelledby="profile-badges-title">
          <h3 id="profile-badges-title" className="h6 fw-bold mb-3">Mis insignias</h3>
          <BadgeGrid badges={rewards.data.badges} />
        </section>
      )}
    </>
  );
}
