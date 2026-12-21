import { useEffect, useState } from 'react';
import { limsService } from '../services/limsService';
import type { LimsSnapshot } from '../types/lims';

const DEFAULT_SNAPSHOT: LimsSnapshot = {
  route: 'dash',
  isNew: false,
  industry: 'Pharmaceutical',
  industries: [],
  openGroups: { 'Monitoring Schedule': true, Reports: true },
  breadcrumbs: ['Environmental Monitoring', 'Dashboard'],
};

export function useLimsState(): LimsSnapshot {
  const [snapshot, setSnapshot] = useState<LimsSnapshot>(() => {
    const engine = limsService.init();
    return engine ? engine.getSnapshot() : DEFAULT_SNAPSHOT;
  });

  useEffect(() => {
    return limsService.subscribe((next) => {
      setSnapshot(next);
    });
  }, []);

  return snapshot;
}
