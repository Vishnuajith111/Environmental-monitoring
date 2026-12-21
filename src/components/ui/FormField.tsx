import React from 'react';

export interface FormFieldProps {
  label: string;
  htmlFor?: string;
  required?: boolean;
  hint?: string;
  fullWidth?: boolean;
  children: React.ReactNode;
}

export const FormField: React.FC<FormFieldProps> = ({
  label,
  htmlFor,
  required = false,
  hint,
  fullWidth = false,
  children,
}) => (
  <div style={fullWidth ? { gridColumn: '1 / -1' } : undefined}>
    <label className="ent-lbl" htmlFor={htmlFor}>
      {label}
      {required ? ' *' : ''}
    </label>
    {children}
    {hint ? <div className="sm2" style={{ marginTop: 3 }}>{hint}</div> : null}
  </div>
);
