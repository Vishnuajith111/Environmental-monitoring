import React from 'react';
import { PageHost } from '../../components';

interface MasterPageProps {
  isNew?: boolean;
}

export const GradePage: React.FC<MasterPageProps> = ({ isNew = false }) => (
  <PageHost route="grade" isNew={isNew} />
);
