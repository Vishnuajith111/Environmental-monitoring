import React from 'react';
import { PageHost } from '../../components';

/**
 * Dedicated Incubation page slot.
 * In Phase 1, Sampling and Incubation share the preserved combined workflow engine (`samp`).
 */
export const IncubationPage: React.FC = () => <PageHost route="samp" />;
