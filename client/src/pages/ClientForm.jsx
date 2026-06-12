import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

import EmptyState from '../components/EmptyState';
import LoadingState from '../components/LoadingState';
import PageHeader from '../components/PageHeader';
import { useClient } from '../hooks/useClients';
import { useCreateClientMutation, useUpdateClientMutation } from '../hooks/useClientMutations';

const defaultFormState = {
  name: '',
  email: '',
  phone: '',
  dob: '',
  notes: ''
};

export default function ClientForm({ mode }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const clientQuery = useClient(id);
  const createMutation = useCreateClientMutation();
  const updateMutation = useUpdateClientMutation();
  const [formState, setFormState] = useState(defaultFormState);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (mode === 'edit' && clientQuery.data) {
      const client = clientQuery.data;
      setFormState({
        name: client.name || '',
        email: client.email || '',
        phone: client.phone || '',
        dob: client.dob ? new Date(client.dob).toISOString().slice(0, 10) : '',
        notes: client.notes || ''
      });
    }
  }, [mode, clientQuery.data]);

  if (mode === 'edit' && clientQuery.isLoading) {
    return <LoadingState label="Loading client form" />;
  }

  if (mode === 'edit' && clientQuery.isError) {
    return <EmptyState title="Unable to load client" description="The client record could not be retrieved." action={<Link to="/clients" className="primary-button">Back to clients</Link>} />;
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
      dob: formState.dob || null
    };

    try {
      if (mode === 'edit') {
        const updated = await updateMutation.mutateAsync({ id, payload });
        navigate(`/clients/${updated._id}`);
      } else {
        const created = await createMutation.mutateAsync(payload);
        navigate(`/clients/${created._id}`);
      }
    } catch (error) {
      setFormError(error.response?.data?.message || 'Unable to save client');
    }
  };

  const submitting = createMutation.isPending || updateMutation.isPending;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={mode === 'edit' ? 'Edit client' : 'New client'}
        title={mode === 'edit' ? 'Update client profile' : 'Create client profile'}
        description="Capture contact details, date of birth, and notes for personalized astrology consulting."
      />

      <form className="surface space-y-6 p-6" onSubmit={handleSubmit}>
        {formError ? <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-200">{formError}</div> : null}

        <div className="grid gap-5 md:grid-cols-2">
          <label className="space-y-2">
            <span className="muted-label">Name</span>
            <input className="input-field" name="name" value={formState.name} onChange={handleChange} placeholder="Client name" required />
          </label>
          <label className="space-y-2">
            <span className="muted-label">Email</span>
            <input className="input-field" type="email" name="email" value={formState.email} onChange={handleChange} placeholder="client@example.com" required />
          </label>
          <label className="space-y-2">
            <span className="muted-label">Phone</span>
            <input className="input-field" name="phone" value={formState.phone} onChange={handleChange} placeholder="Phone number" />
          </label>
          <label className="space-y-2">
            <span className="muted-label">Date of birth</span>
            <input className="input-field" type="date" name="dob" value={formState.dob} onChange={handleChange} />
          </label>
        </div>

        <label className="block space-y-2">
          <span className="muted-label">Notes</span>
          <textarea className="textarea-field min-h-40" name="notes" value={formState.notes} onChange={handleChange} placeholder="Context, preferences, recurring questions, and important history." />
        </label>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-6">
          <p className="text-sm text-slate-400">
            {mode === 'edit' && clientQuery.data ? `Current zodiac sign: ${clientQuery.data.zodiacSign || 'Unknown'}` : 'Zodiac sign will be derived automatically from the date of birth.'}
          </p>
          <div className="flex gap-3">
            <Link to={mode === 'edit' ? `/clients/${id}` : '/clients'} className="secondary-button">
              Cancel
            </Link>
            <button type="submit" className="primary-button" disabled={submitting}>
              {submitting ? 'Saving...' : 'Save client'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}