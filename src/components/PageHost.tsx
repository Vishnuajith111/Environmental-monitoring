import React, { useEffect } from 'react';
import { limsService } from '../services/limsService';
import type { EngineRoute } from '../types/lims';

interface PageHostProps {
  route: EngineRoute;
  isNew?: boolean;
}

export const PageHost: React.FC<PageHostProps> = ({ route, isNew = false }) => {
  useEffect(() => {
    limsService.mountPage(route, isNew);
  }, [route, isNew]);

  return <div className="pg" id="pg" />;
};
