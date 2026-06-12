import { Link } from 'react-router-dom';

import { formatDate } from '../utils/date';
import { getFollowUpBadgeClasses } from '../utils/stats';

export default function FollowUpAlert({ overdueFollowUps, upcomingFollowUps }) {
  if (!overdueFollowUps.length && !upcomingFollowUps.length) {
    return (
      <div className="surface p-6 text-sm text-slate-400">
        No follow-ups are currently due.
      </div>
    );
  }

  return (
    <div className="surface p-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="muted-label">Follow-up tracking</p>
          <h3 className="section-title mt-2">Priority follow-ups</h3>
        </div>
        <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${getFollowUpBadgeClasses(overdueFollowUps.length ? 'danger' : 'warning')}`}>
          {overdueFollowUps.length} overdue
        </span>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold text-rose-200">Overdue</p>
          <div className="mt-3 space-y-3">
            {overdueFollowUps.slice(0, 4).map((consultation) => (
              <div key={consultation._id} className="rounded-2xl border border-rose-500/20 bg-rose-500/5 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-medium text-white">{consultation.clientId?.name || 'Client'}</p>
                    <p className="text-xs text-slate-400">{formatDate(consultation.followUpDate)}</p>
                  </div>
                  <Link to={`/consultations/${consultation._id}/edit`} className="text-xs font-semibold text-rose-200 hover:text-rose-100">
                    Edit
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-amber-200">Upcoming next 7 days</p>
          <div className="mt-3 space-y-3">
            {upcomingFollowUps.slice(0, 4).map((consultation) => (
              <div key={consultation._id} className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-medium text-white">{consultation.clientId?.name || 'Client'}</p>
                    <p className="text-xs text-slate-400">{formatDate(consultation.followUpDate)}</p>
                  </div>
                  <Link to={`/consultations/${consultation._id}/edit`} className="text-xs font-semibold text-amber-200 hover:text-amber-100">
                    Edit
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}