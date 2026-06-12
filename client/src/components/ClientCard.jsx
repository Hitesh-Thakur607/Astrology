import { Link } from 'react-router-dom';

import ZodiacBadge from './ZodiacBadge';
import { formatDate } from '../utils/date';

const followUpStyles = {
  Overdue: 'border-rose-500/30 bg-rose-500/10 text-rose-200',
  Upcoming: 'border-amber-500/30 bg-amber-500/10 text-amber-200',
  Scheduled: 'border-sky-500/30 bg-sky-500/10 text-sky-200',
  'No follow-up': 'border-slate-700 bg-slate-800 text-slate-300'
};

export default function ClientCard({ client, lastConsultationDate, followUpStatus }) {
  return (
    <Link to={`/clients/${client._id}`} className="surface surface-hover block p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="text-lg font-semibold text-white">{client.name}</h3>
            <ZodiacBadge sign={client.zodiacSign} />
          </div>
          <p className="mt-1 text-sm text-slate-400">{client.email}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${followUpStyles[followUpStatus.label] || followUpStyles['No follow-up']}`}>
            {followUpStatus.label}
          </span>
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="muted-label">Last consultation</p>
          <p className="mt-2 text-sm text-slate-200">{formatDate(lastConsultationDate)}</p>
        </div>
        <div>
          <p className="muted-label">Date of birth</p>
          <p className="mt-2 text-sm text-slate-200">{formatDate(client.dob)}</p>
        </div>
      </div>
    </Link>
  );
}