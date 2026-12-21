const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

export const pad2 = (n: number): string => String(n).padStart(2, '0');

export function formatHeaderClock(d: Date = new Date()): string {
  const hr = d.getHours();
  return `${pad2(d.getDate())}-${MONTHS[d.getMonth()]}-${d.getFullYear()} ${pad2(hr % 12 || 12)}:${pad2(d.getMinutes())} ${hr < 12 ? 'AM' : 'PM'}`;
}

export function parseHashRoute(hash: string): { route: string; isNew: boolean } {
  const clean = (hash || '#dash').replace(/^#/, '');
  const isNew = /-new$/.test(clean);
  const route = clean.replace(/-new$/, '') || 'dash';
  return { route, isNew };
}

export function escapeHtml(value: unknown): string {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => {
    switch (ch) {
      case '&':
        return '&amp;';
      case '<':
        return '&lt;';
      case '>':
        return '&gt;';
      case '"':
        return '&quot;';
      case "'":
        return '&#39;';
      default:
        return ch;
    }
  });
}
