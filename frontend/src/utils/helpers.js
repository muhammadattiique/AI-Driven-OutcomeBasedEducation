export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

export function formatPercent(value, decimals = 1) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) return '0%';
  return `${Number(value).toFixed(decimals)}%`;
}

export function formatDate(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function getAttainmentMeta(score) {
  const num = Number(score) || 0;
  if (num >= 80) {
    return {
      label: 'Exemplary',
      variant: 'success',
      description: 'Exceeds KPI benchmark (>=80%)',
    };
  }
  if (num >= 65) {
    return {
      label: 'Attained',
      variant: 'info',
      description: 'Meets KPI target (>=65%)',
    };
  }
  if (num >= 50) {
    return {
      label: 'Borderline',
      variant: 'warning',
      description: 'Approaching threshold (50–64%)',
    };
  }
  return {
    label: 'Below Target',
    variant: 'danger',
    description: 'Requires CQI intervention (<50%)',
  };
}

export function getRiskMeta(risk) {
  const normalized = String(risk || '').toLowerCase();
  if (normalized.includes('high')) {
    return { label: 'High Risk', variant: 'danger', iconType: 'alert' };
  }
  if (normalized.includes('moderate') || normalized.includes('medium')) {
    return { label: 'Moderate Risk', variant: 'warning', iconType: 'warning' };
  }
  return { label: 'Low Risk', variant: 'success', iconType: 'check' };
}

export function exportToCsv(filename, rows) {
  if (!rows || !rows.length) return;
  const headers = Object.keys(rows[0]);
  const csvContent = [
    headers.join(','),
    ...rows.map((row) =>
      headers
        .map((field) => {
          const val = row[field] ?? '';
          const escaped = String(val).replace(/"/g, '""');
          return `"${escaped}"`;
        })
        .join(',')
    ),
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
}

export function getInitials(name) {
  if (!name) return 'OB';
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');
}
