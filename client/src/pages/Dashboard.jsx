import { useClients } from '../hooks/useClients';
import { useConsultations } from '../hooks/useConsultations';
import LoadingState from '../components/LoadingState';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import FollowUpAlert from '../components/FollowUpAlert';
import { getDashboardStats } from '../utils/stats';

export default function Dashboard() {
  const clientsQuery = useClients();
  const consultationsQuery = useConsultations();

  if (clientsQuery.isLoading || consultationsQuery.isLoading) {
    return <LoadingState label="Loading dashboard" />;
  }

  if (clientsQuery.isError || consultationsQuery.isError) {
    return (
      <div className="surface p-6 text-sm text-rose-200">
        Unable to load dashboard data.
      </div>
    );
  }

  const { totalClients, consultationsThisMonth, upcomingFollowUps, overdueFollowUps } = getDashboardStats(
    clientsQuery.data || [],
    consultationsQuery.data || []
  );

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Overview"
        title="Dashboard"
        description="Monitor your client book, monthly activity, and follow-ups from a single view."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total clients" value={totalClients} tone="accent" hint="Active client records in the CRM" />
        <StatCard label="Consultations this month" value={consultationsThisMonth} hint="Scheduled or completed in the current month" />
        <StatCard label="Upcoming follow-ups" value={upcomingFollowUps.length} tone="warning" hint="Due in the next 7 days" />
        <StatCard label="Overdue follow-ups" value={overdueFollowUps.length} tone="danger" hint="Past due and marked in red" />
      </div>

      <FollowUpAlert overdueFollowUps={overdueFollowUps} upcomingFollowUps={upcomingFollowUps} />
    </div>
  );
}