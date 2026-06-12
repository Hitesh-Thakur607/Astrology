import { useDeferredValue, useState } from 'react';
import { Link } from 'react-router-dom';

import ClientCard from '../components/ClientCard';
import EmptyState from '../components/EmptyState';
import LoadingState from '../components/LoadingState';
import PageHeader from '../components/PageHeader';
import SearchBar from '../components/SearchBar';
import { useClients } from '../hooks/useClients';
import { useConsultations } from '../hooks/useConsultations';
import { getClientFollowUpStatus, getClientConsultations, getLastConsultationDate, getMongoId } from '../utils/stats';

export default function Clients() {
  const [searchTerm, setSearchTerm] = useState('');
  const deferredSearchTerm = useDeferredValue(searchTerm);
  const clientsQuery = useClients();
  const consultationsQuery = useConsultations();

  if (clientsQuery.isLoading || consultationsQuery.isLoading) {
    return <LoadingState label="Loading clients" />;
  }

  if (clientsQuery.isError || consultationsQuery.isError) {
    return (
      <div className="surface p-6 text-sm text-rose-200">
        Unable to load client list.
      </div>
    );
  }

  const clients = clientsQuery.data || [];
  const consultations = consultationsQuery.data || [];
  const normalizedSearch = deferredSearchTerm.trim().toLowerCase();

  const filteredClients = clients.filter((client) => {
    const haystack = `${client.name || ''} ${client.zodiacSign || ''}`.toLowerCase();
    return haystack.includes(normalizedSearch);
  });

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Clients"
        title="Client directory"
        description="Search by name or zodiac sign and review consultation history, latest activity, and follow-up status."
        action={<Link to="/clients/new" className="primary-button">Add Client</Link>}
      />

      <SearchBar
        value={searchTerm}
        onChange={setSearchTerm}
        placeholder="Search by client name or zodiac sign"
      />

      {filteredClients.length ? (
        <div className="grid gap-4">
          {filteredClients.map((client) => {
            const clientId = client._id;
            const lastConsultationDate = getLastConsultationDate(clientId, consultations);
            const followUpStatus = getClientFollowUpStatus(clientId, consultations);

            return (
              <ClientCard
                key={client._id}
                client={client}
                lastConsultationDate={lastConsultationDate}
                followUpStatus={followUpStatus}
              />
            );
          })}
        </div>
      ) : (
        <EmptyState
          title="No clients found"
          description="Try a different search term or add a new client record."
          action={<Link to="/clients/new" className="primary-button">Add Client</Link>}
        />
      )}
    </div>
  );
}