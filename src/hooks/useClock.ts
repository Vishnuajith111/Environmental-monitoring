import { useEffect, useState } from 'react';
import { formatHeaderClock } from '../utils/formatters';

export function useClock(intervalMs = 30000): string {
  const [clock, setClock] = useState<string>(() => formatHeaderClock());

  useEffect(() => {
    const id = window.setInterval(() => setClock(formatHeaderClock()), intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);

  return clock;
}
