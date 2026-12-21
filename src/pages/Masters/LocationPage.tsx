import React from 'react';
import { PageHost } from '../../components';

interface MasterPageProps {
  isNew?: boolean;
}

export const LocationPage: React.FC<MasterPageProps> = ({ isNew = false }) => (
  <PageHost route="loc" isNew={isNew} />
);
