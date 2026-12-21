import React from 'react';
import { PageHost } from '../../components';

interface MasterPageProps {
  isNew?: boolean;
}

export const SchedulePage: React.FC<MasterPageProps> = ({ isNew = false }) => (
  <PageHost route="sched" isNew={isNew} />
);
