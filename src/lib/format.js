// Hungarian price format: 4890 -> "4 890 Ft" (non-breaking spaces)
export function ft(value) {
  if (value === undefined || value === null || value === '') return '';
  const n = Number(value);
  const s = String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${s} Ft`;
}
