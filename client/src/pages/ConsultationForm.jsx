import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';

import EmptyState from '../components/EmptyState';
import LoadingState from '../components/LoadingState';
import PageHeader from '../components/PageHeader';
import { useConsultation } from '../hooks/useConsultations';
import { useClients } from '../hooks/useClients';
import { useCreateConsultationMutation, useUpdateConsultationMutation } from '../hooks/useConsultationMutations';

const defaultFormState = {
  clientId: '',
  date: '',
  type: 'natal',
  summary: '',
  followUpDate: ''
};

export default function ConsultationForm({ mode }) {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const clientsQuery = useClients();
  const consultationQuery = useConsultation(id);
  const createMutation = useCreateConsultationMutation();
  const updateMutation = useUpdateConsultationMutation();
  const [formState, setFormState] = useState(defaultFormState);
  const [formError, setFormError] = useState('');

  const defaultClientId = searchParams.get('clientId') || '';

  useEffect(() => {
    if (defaultClientId && mode === 'create') {
      setFormState((current) => ({ ...current, clientId: defaultClientId }));
    }
  }, [defaultClientId, mode]);

  useEffect(() => {
    if (mode === 'edit' && consultationQuery.data) {
      const consultation = consultationQuery.data;
      setFormState({
        clientId: consultation.clientId?._id || consultation.clientId || '',
        date: consultation.date ? new Date(consultation.date).toISOString().slice(0, 10) : '',
        type: consultation.type || 'natal',
        summary: consultation.summary || '',
        followUpDate: consultation.followUpDate ? new Date(consultation.followUpDate).toISOString().slice(0, 10) : ''
      });
    }
  }, [mode, consultationQuery.data]);

  if (clientsQuery.isLoading || (mode === 'edit' && consultationQuery.isLoading)) {
    return <LoadingState label="Loading consultation form" />;
  }

  if (clientsQuery.isError || (mode === 'edit' && consultationQuery.isError)) {
    return <EmptyState title="Unable to load consultation" description="The requested consultation could not be retrieved." action={<Link to="/clients" className="primary-button">Back to clients</Link>} />;
  }

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError('');

    const payload = {
      ...formState,
      date: formState.date || null,
      followUpDate: formState.followUpDate || null
    };

    try {
      if (mode === 'edit') {
        const updated = await updateMutation.mutateAsync({ id, payload });
        navigate(`/clients/${updated.clientId._id || updated.clientId}`);
      } else {
        const created = await createMutation.mutateAsync(payload);
        navigate(`/clients/${created.clientId._id || created.clientId}`);
      }
    } catch (error) {
      setFormError(error.response?.data?.message || 'Unable to save consultation');
    }
  };

  const submitting = createMutation.isPending || updateMutation.isPending;
  const clients = clientsQuery.data || [];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={mode === 'edit' ? 'Edit consultation' : 'New consultation'}
        title={mode === 'edit' ? 'Update consultation' : 'Record new consultation'}
        description="Track consultation type, notes, and follow-up timing for each client."
      />

      <form className="surface space-y-6 p-6" onSubmit={handleSubmit}>
        {formError ? <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-200">{formError}</div> : null}

        <div className="grid gap-5 md:grid-cols-2">
          <label className="space-y-2 md:col-span-2">
            <span className="muted-label">Client</span>
            <select className="select-field" name="clientId" value={formState.clientId} onChange={handleChange} required>
              <option value="">Select client</option>
              {clients.map((client) => (
                <option key={client._id} value={client._id}>
                  {client.name} {client.zodiacSign ? `(${client.zodiacSign})` : ''}
                </option>
              ))}
            </select>
          </label>
          <label className="space-y-2">
            <span className="muted-label">Consultation date</span>
            <input className="input-field" type="date" name="date" value={formState.date} onChange={handleChange} required />
          </label>
          <label className="space-y-2">
            <span className="muted-label">Type</span>
            <select className="select-field" name="type" value={formState.type} onChange={handleChange} required>
              <option value="natal">Natal</option>
              <option value="transit">Transit</option>
              <option value="synastry">Synastry</option>
              <option value="solar return">Solar Return</option>
            </select>
          </label>
          <label className="space-y-2">
            <span className="muted-label">Follow-up date</span>
            <input className="input-field" type="date" name="followUpDate" value={formState.followUpDate} onChange={handleChange} />
          </label>
        </div>

        <label className="block space-y-2">
          <span className="muted-label">Summary</span>
          <textarea className="textarea-field min-h-44" name="summary" value={formState.summary} onChange={handleChange} placeholder="Summarize chart themes, timing, recommendations, and next steps." />
        </label>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-6">
          <p className="text-sm text-slate-400">Follow-up dates are used for dashboard alerts and client follow-up status.</p>
          <div className="flex gap-3">
            <Link to="/clients" className="secondary-button">
              Cancel
            </Link>
            <button type="submit" className="primary-button" disabled={submitting}>
              {submitting ? 'Saving...' : 'Save consultation'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}