/**
 * Shared Indian ('en-IN') comma-formatting helpers used across dashboards, GIS maps,
 * tables, and official exports so numeric values are formatted consistently.
 */

export const formatCount = (val) => {
  if (val === undefined || val === null || val === '') return '0';
  const num = Number(val);
  if (Number.isNaN(num)) return String(val);
  return Math.round(num).toLocaleString('en-IN');
};

export const formatDecimal = (val, decimals = 2, trimTrailingZeroZero = false) => {
  if (val === undefined || val === null || val === '') return '0';
  const num = Number(val);
  if (Number.isNaN(num)) return String(val);
  if (num === 0 && trimTrailingZeroZero) return '0';
  const formatted = num.toLocaleString('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return trimTrailingZeroZero && decimals === 2
    ? formatted.replace(/\.00$/, '')
    : formatted;
};

export const formatNumberPreserveDecimals = (val, maxDecimals = 4) => {
  if (val === undefined || val === null || val === '') return '-';
  const num = Number(val);
  if (Number.isNaN(num)) return String(val);
  return num.toLocaleString('en-IN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxDecimals,
  });
};

export const formatIndianPaginationRows = ({ from, to, count }) =>
  `${Number(from).toLocaleString('en-IN')}–${Number(to).toLocaleString('en-IN')} of ${
    count !== -1 ? Number(count).toLocaleString('en-IN') : `more than ${Number(to).toLocaleString('en-IN')}`
  }`;
