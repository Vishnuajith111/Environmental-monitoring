import React from 'react';
import { PageHost } from '../../components';
import type { EngineRoute } from '../../types/lims';

export type ReportRoute = Extract<
  EngineRoute,
  'coar' | 'spr' | 'expr' | 'incr' | 'colr' | 'lhr' | 'trd' | 'rdr'
>;

interface ReportsPageProps {
  route: ReportRoute;
}

export const ReportsPage: React.FC<ReportsPageProps> = ({ route }) => (
  <PageHost route={route} />
);
