import { Link } from 'react-router-dom';

import { formatDate, formatDateTime } from '../utils/date';
import { getConsultationTypeLabel } from '../utils/stats';

export default function ConsultationTimeline({ consultations }) {
  const sortedConsultations = [...consultations].sort((left, right) => new Date(right.date) - new Date(left.date));

  return (
    <div className="space-y-4">
      {sortedConsultations.map((consultation) => {
        return (
          <article key={consultation._id} className="surface p-5">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-brand-500/30 bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-200">
                    {getConsultationTypeLabel(consultation.type)}
                  </span>
                  <span className="text-sm text-slate-400">{formatDateTime(consultation.date)}</span>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-200">{consultation.summary || 'No summary provided.'}</p>
                <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-400">
                  <span>Follow-up: {formatDate(consultation.followUpDate)}</span>
                  {consultation.clientId?.name ? <span>Client: {consultation.clientId.name}</span> : null}
                </div>
              </div>
              <div className="flex gap-2">
                <Link to={`/consultations/${consultation._id}/edit`} className="secondary-button">
                  Edit
                </Link>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}