import { Col, ProgressBar, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { ErrorState, Loader, PageHeader } from '../components/Feedback';
import RecommendedLessons from '../components/RecommendedLessons';
import { useApi } from '../hooks/useApi';
import { subjectService } from '../services/subjectService';

/** Biblioteca educativa: listado de las seis materias. */
export default function LibraryPage() {
  const { data, loading, error, reload } = useApi(() => subjectService.getSubjects(), []);

  return (
    <>
      <PageHeader title="Biblioteca educativa" subtitle="Elige una materia y avanza lección por lección." icon="bi-book" />
      <RecommendedLessons title="Lo que te conviene estudiar ahora" />
      {loading && <Loader text="Cargando materias..." />}
      {error && <ErrorState message={error} onRetry={reload} />}
      <Row className="g-4">
        {data?.map((subject) => (
          <Col md={6} xl={4} key={subject.id}>
            <article className="eq-card eq-card-hover p-4 h-100 d-flex flex-column">
              <div className="d-flex align-items-center gap-3 mb-3">
                <span className="icon-bubble icon-bubble-lg" style={{ background: `${subject.color}22`, color: subject.color }} aria-hidden="true">
                  <i className={`bi ${subject.icon}`} />
                </span>
                <div>
                  <h2 className="h5 fw-bold mb-1">{subject.name}</h2>
                  <div className="d-flex flex-wrap gap-2 small text-muted">
                    <span><i className="bi bi-bar-chart me-1" aria-hidden="true" />{subject.difficulty}</span>
                    <span><i className="bi bi-clock me-1" aria-hidden="true" />{subject.estimatedMinutes} min</span>
                  </div>
                </div>
              </div>
              <p className="text-muted">{subject.description}</p>

              <ul className="list-unstyled small mb-3">
                {subject.lessons.map((lesson) => (
                  <li key={lesson.id} className="d-flex align-items-center gap-2 py-1">
                    <i
                      className={`bi ${lesson.completed ? 'bi-check-circle-fill text-success' : 'bi-circle text-muted'}`}
                      aria-label={lesson.completed ? 'Completada' : 'Pendiente'}
                    />
                    <span>{lesson.title}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto">
                <div className="d-flex justify-content-between small mb-1">
                  <span>
                    {subject.completedCount}/{subject.lessonCount} lecciones
                  </span>
                  <span className="text-muted">{subject.progress}%</span>
                </div>
                <ProgressBar now={subject.progress} className="progress-eq mb-3" aria-label={`Progreso en ${subject.name}: ${subject.progress}%`} />
                <Link to={`/biblioteca/${subject.id}`} className="btn btn-eq w-100">
                  {subject.completedCount === 0 ? 'Comenzar' : subject.progress === 100 ? 'Repasar' : 'Continuar'}
                  <i className="bi bi-arrow-right ms-2" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </Col>
        ))}
      </Row>
    </>
  );
}
