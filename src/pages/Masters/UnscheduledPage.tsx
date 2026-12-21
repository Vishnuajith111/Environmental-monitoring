import React from 'react';
import { PageHost } from '../../components';

interface MasterPageProps {
  isNew?: boolean;
}

export const UnscheduledPage: React.FC<MasterPageProps> = ({ isNew = false }) => (
  <PageHost route="uns" isNew={isNew} />
);
