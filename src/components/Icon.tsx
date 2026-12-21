import React from 'react';
import { ICON_PATHS } from '../utils/icons';

interface IconProps {
  name: string;
  className?: string;
}

export const Icon: React.FC<IconProps> = ({ name, className = 'ic' }) => {
  const pathMarkup = ICON_PATHS[name] ?? ICON_PATHS.boxes;
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: pathMarkup }}
    />
  );
};
