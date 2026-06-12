import { formatDate, isPastDue, isWithinNextDays } from './date';

export function getMongoId(value) {
  if (!value) {
    return '';
  }

  if (typeof value === 'string') {
    return value;
  }

  return String(value._id || value.id || '');
}

export function getClientConsultations(clientId, consultations) {
  return consultations.filter((consultation) => getMongoId(consultation.clientId) === clientId);
}

export function getLastConsultationDate(clientId, consultations) {
  const clientConsultations = getClientConsultations(clientId, consultations);

  if (!clientConsultations.length) {
    return null;
  }

  return clientConsultations.reduce((latest, current) => {
    const currentDate = new Date(current.date).getTime();
    const latestDate = latest ? new Date(latest).getTime() : -Infinity;

    return currentDate > latestDate ? current.date : latest;
  }, null);
}

export function getClientFollowUpStatus(clientId, consultations) {
  const clientConsultations = getClientConsultations(clientId, consultations);
  const followUps = clientConsultations
    .map((consultation) => consultation.followUpDate)
    .filter(Boolean);

  if (!followUps.length) {
    return { label: 'No follow-up', tone: 'neutral' };
  }

  const now = new Date();
  const overdue = followUps.some((date) => isPastDue(date, now));
  if (overdue) {
    return { label: 'Overdue', tone: 'danger' };
  }

  const upcoming = followUps.some((date) => isWithinNextDays(date, 7, now));
  if (upcoming) {
    return { label: 'Upcoming', tone: 'warning' };
  }

  return { label: 'Scheduled', tone: 'info' };
}

export function getDashboardStats(clients, consultations) {
  const now = new Date();
  const upcomingFollowUps = consultations.filter((consultation) => consultation.followUpDate && isWithinNextDays(consultation.followUpDate, 7, now) && !isPastDue(consultation.followUpDate, now));
  const overdueFollowUps = consultations.filter((consultation) => consultation.followUpDate && isPastDue(consultation.followUpDate, now));
  const consultationsThisMonth = consultations.filter((consultation) => {
    const date = new Date(consultation.date);
    return !Number.isNaN(date.getTime()) && date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
  });

  return {
    totalClients: clients.length,
    consultationsThisMonth: consultationsThisMonth.length,
    upcomingFollowUps,
    overdueFollowUps
  };
}

export function getFollowUpBadgeClasses(tone) {
  if (tone === 'danger') return 'border-rose-500/40 bg-rose-500/10 text-rose-200';
  if (tone === 'warning') return 'border-amber-500/40 bg-amber-500/10 text-amber-200';
  if (tone === 'info') return 'border-sky-500/40 bg-sky-500/10 text-sky-200';
  return 'border-slate-700 bg-slate-800 text-slate-300';
}

export function getConsultationTypeLabel(type) {
  const labels = {
    natal: 'Natal',
    transit: 'Transit',
    synastry: 'Synastry',
    'solar return': 'Solar Return'
  };

  return labels[type] || type;
}

export { formatDate };