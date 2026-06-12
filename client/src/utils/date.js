export function formatDate(value, options = {}) {
  if (!value) {
    return '—';
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return '—';
  }

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    ...options
  }).format(date);
}

export function formatDateTime(value) {
  if (!value) {
    return '—';
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return '—';
  }

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  }).format(date);
}

export function isSameMonth(value, reference = new Date()) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return false;
  }

  return date.getMonth() === reference.getMonth() && date.getFullYear() === reference.getFullYear();
}

export function isWithinNextDays(value, days, reference = new Date()) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return false;
  }

  const start = reference.getTime();
  const end = start + days * 24 * 60 * 60 * 1000;
  const time = date.getTime();

  return time >= start && time <= end;
}

export function isPastDue(value, reference = new Date()) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return false;
  }

  return date.getTime() < reference.getTime();
}