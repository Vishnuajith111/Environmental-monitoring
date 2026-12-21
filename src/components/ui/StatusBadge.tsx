import React from 'react';

export interface StatusBadgeProps {
  status: string;
  locked?: boolean;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  locked = false,
  className = '',
}) => {
  const safeKey = status.replace(/[^A-Za-z0-9]/g, '');
  return (
    <span className={`ent-status ent-st-${safeKey} ${className}`.trim()}>
      {status}
      {locked ? ' (Locked)' : ''}
    </span>
  );
};
