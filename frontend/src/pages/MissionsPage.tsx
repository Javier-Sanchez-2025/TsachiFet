import { useState } from 'react';
import { Col, Nav, Row } from 'react-bootstrap';
import { ErrorState, Loader, PageHeader } from '../components/Feedback';
import MissionCard from '../components/MissionCard';
import { useApi } from '../hooks/useApi';
import { useAuth, useToast } from '../hooks/useContexts';
import { getErrorMessage } from '../services/api';
import { missionService } from '../services/missionService';
import type { Mission } from '../types';

type Filter = 'todas' | 'diaria' | 'semanal';

/** Misiones diarias y semanales con su progreso real. */
export default function MissionsPage() {
  const { refreshUser } = useAuth();
  const { notify, celebrate } = useToast();
  const { data, setData, loading, error, reload } = useApi(() => missionService.getMissions(), []);
  const [filter, setFilter] = useState<Filter>('todas');
  const [claimingId, setClaimingId] = useState<string | null>(null);

  const claim = async (mission: Mission) => {
    setClaimingId(mission.id);
    try {
      const res = await missionService.claimMission(mission.id);
      // Actualizamos la misión en la lista con la respuesta del servidor.
      setData((list) => list?.map((m) => (m.id === mission.id ? res.data.mission : m)) ?? null);
      celebrate(res.data.outcome);
      await refreshUser();
      await reload();
    } catch (err) {
      notify(getErrorMessage(err), 'danger');
    } finally {
      setClaimingId(null);
    }
  };

  const missions = (data ?? []).filter((m) => filter === 'todas' || m.period === filter);
  const completed = (data ?? []).filter((m) => m.status !== 'pendiente').length;

  return (
    <>
      <PageHeader
        title="Misiones y desafíos"
        subtitle="Completa actividades para avanzar. Las diarias se reinician cada día y las semanales cada lunes."
        icon="bi-flag-fill"
        actions={
          <span className="stat-chip">
            <i className="bi bi-check2-circle text-success" aria-hidden="true" /> {completed}/{data?.length ?? 0} completadas
          </span>
        }
      />

      <Nav variant="pills" className="mb-4 gap-2" activeKey={filter} onSelect={(k) => setFilter((k as Filter) ?? 'todas')} role="tablist">
        {(['todas', 'diaria', 'semanal'] as Filter[]).map((f) => (
          <Nav.Item key={f}>
            <Nav.Link eventKey={f} role="tab" aria-selected={filter === f}>
              {f === 'todas' ? 'Todas' : f === 'diaria' ? 'Diarias' : 'Semanales'}
            </Nav.Link>
          </Nav.Item>
        ))}
      </Nav>

      {loading && !data && <Loader text="Cargando misiones..." />}
      {error && <ErrorState message={error} onRetry={reload} />}
      <Row className="g-4">
        {missions.map((m) => (
          <Col md={6} xl={4} key={m.id}>
            <div className="position-relative h-100">
              <span className="badge rounded-pill text-bg-light border position-absolute" style={{ top: -10, right: 12, zIndex: 1 }}>
                {m.period === 'diaria' ? 'Diaria' : 'Semanal'}
              </span>
              <MissionCard mission={m} onClaim={claim} claiming={claimingId === m.id} />
            </div>
          </Col>
        ))}
      </Row>
    </>
  );
}
