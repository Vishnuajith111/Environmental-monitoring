import React from 'react';

export interface ReportShellProps {
  title: string;
  subtitle?: string;
  disclaimer?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}

export const ReportShell: React.FC<ReportShellProps> = ({
  title,
  subtitle,
  disclaimer,
  actions,
  children,
}) => (
  <div className="pg">
    <div className="pt">
      <div>
        <h1>{title}</h1>
        {subtitle && <div className="sm2">{subtitle}</div>}
      </div>
      {actions && <div className="pb">{actions}</div>}
    </div>
    {disclaimer && <div className="note-a">{disclaimer}</div>}
    <div className="sv-card">
      <div style={{ padding: 16 }}>{children}</div>
    </div>
  </div>
);
