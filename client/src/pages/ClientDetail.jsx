import { Link, useNavigate, useParams } from 'react-router-dom';

import ConsultationTimeline from '../components/ConsultationTimeline';
import EmptyState from '../components/EmptyState';
import LoadingState from '../components/LoadingState';
import PageHeader from '../components/PageHeader';
import ZodiacBadge from '../components/ZodiacBadge';
import { useClient } from '../hooks/useClients';
import { useClientConsultations } from '../hooks/useConsultations';
import { formatDate } from '../utils/date';

export default function ClientDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const clientQuery = useClient(id);
  const consultationsQuery = useClientConsultations(id);

  if (clientQuery.isLoading || consultationsQuery.isLoading) {
    return <LoadingState label="Loading client profile" />;
  }

  if (clientQuery.isError || consultationsQuery.isError) {
    return (
      <div className="surface p-6 text-sm text-rose-200">
        Unable to load client detail.
      </div>
    );
  }

  const client = clientQuery.data;
  const consultations = consultationsQuery.data || [];

  if (!client) {
    return <EmptyState title="Client not found" description="The requested client record does not exist." action={<Link to="/clients" className="primary-button">Back to clients</Link>} />;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Client detail"
        title={client.name}
        description="Review the full profile and consultation timeline."
        action={
          <div className="flex flex-wrap gap-2">
            <Link to={`/consultations/new?clientId=${client._id}`} className="primary-button">
              Add Consultation
            </Link>
            <Link to={`/clients/${client._id}/edit`} className="secondary-button">
              Edit Client
            </Link>
          </div>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <section className="surface p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="muted-label">Profile</p>
              <div className="mt-3 flex items-center gap-3">
                <h3 className="section-title">{client.name}</h3>
                <ZodiacBadge sign={client.zodiacSign} />
              </div>
            </div>
          </div>

          <dl className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <dt className="muted-label">Email</dt>
              <dd className="mt-2 text-sm text-slate-200">{client.email}</dd>
            </div>
            <div>
              <dt className="muted-label">Phone</dt>
              <dd className="mt-2 text-sm text-slate-200">{client.phone || '—'}</dd>
            </div>
            <div>
              <dt className="muted-label">Date of birth</dt>
              <dd className="mt-2 text-sm text-slate-200">{formatDate(client.dob)}</dd>
            </div>
            <div>
              <dt className="muted-label">Created at</dt>
              <dd className="mt-2 text-sm text-slate-200">{formatDate(client.createdAt)}</dd>
            </div>
          </dl>

          <div className="mt-6">
            <p className="muted-label">Notes</p>
            <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-300">
              {client.notes || 'No notes added yet.'}
            </p>
          </div>
        </section>

        <section className="surface p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="muted-label">Activity</p>
              <h3 className="section-title mt-2">Consultation timeline</h3>
            </div>
            <Link to={`/consultations/new?clientId=${client._id}`} className="secondary-button">
              New Consultation
            </Link>
          </div>

          <div className="mt-6">
            {consultations.length ? (
              <ConsultationTimeline consultations={consultations} />
            ) : (
              <EmptyState
                title="No consultations yet"
                description="Create the first consultation to start the timeline."
                action={<Link to={`/consultations/new?clientId=${client._id}`} className="primary-button">Add Consultation</Link>}
              />
            )}
          </div>
        </section>
      </div>
    </div>
  );
}