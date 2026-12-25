import React from 'react';
import { useClock } from '../hooks/useClock';
import { HEADER_ACTIONS } from '../services/navigation';
import { Icon } from './Icon';
import { LabIconicsLogo } from './LabIconicsLogo';

interface HeaderProps {
  sidebarCollapsed: boolean;
  userName?: string;
  userRole?: string;
  onToggleSidebar: () => void;
  onBrandClick: () => void;
  onActionClick: (title: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  sidebarCollapsed,
  userName = 'User',
  userRole = 'Pending Assignment',
  onToggleSidebar,
  onBrandClick,
  onActionClick,
}) => {
  const clock = useClock();
  const label = sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar';

  return (
    <header>
      <button
        type="button"
        id="navtg"
        aria-label={label}
        aria-expanded={!sidebarCollapsed}
        aria-controls="nav"
        title={label}
        onClick={onToggleSidebar}
      >
        <svg
          viewBox="0 0 24 24"
          width={18}
          height={18}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.9}
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      <button
        type="button"
        className="brand-link"
        id="brnd"
        title="Go to Dashboard"
        onClick={onBrandClick}
      >
        <LabIconicsLogo className="logo" size={32} />
        <div className="brand">
          LAB ICONICS<span className="brand-sub"> LIMS-ELN</span><small>v3.0</small>
        </div>
      </button>

      <div className="hr">
        <span id="clk" className="hr-clk">{clock}</span>
        <span className="hr-inst">Instance - 3.1b |</span>
        <span className="hr-user">{userName.toUpperCase()}</span>
        <span className="hr-role">{userRole}</span>
        <span className="hi" id="hi">
          {HEADER_ACTIONS.map((action) => (
            <button
              key={action.title}
              type="button"
              data-act={action.title}
              title={action.title}
              aria-label={action.title}
              onClick={() => onActionClick(action.title)}
            >
              <Icon name={action.icon} className="hic" />
            </button>
          ))}
        </span>
      </div>
    </header>
  );
};
