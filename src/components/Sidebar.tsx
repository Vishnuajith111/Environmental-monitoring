import React from 'react';
import { canAccessRoute } from '../services/rbac';
import type { EngineRoute, MenuGroup } from '../types/lims';
import type { AccountStatus, UserRole } from '../types/rbac';
import { Icon } from './Icon';

interface SidebarProps {
  menu: MenuGroup[];
  activeRoute: EngineRoute;
  openGroups: Record<string, boolean>;
  userRole?: UserRole;
  userStatus?: AccountStatus;
  userName?: string;
  userRoleLabel?: string;
  navRef: React.RefObject<HTMLElement | null>;
  onSelectRoute: (route: EngineRoute) => void;
  onToggleGroup: (groupTitle: string) => void;
  onCloseMobile?: () => void;
  onProfileClick?: () => void;
  onSignOut?: () => void;
  onInactiveModuleClick: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  menu,
  activeRoute,
  openGroups,
  userRole,
  userStatus,
  userName = 'User',
  userRoleLabel = '',
  navRef,
  onSelectRoute,
  onToggleGroup,
  onCloseMobile,
  onProfileClick,
  onSignOut,
  onInactiveModuleClick,
}) => {
  const allowed = (r?: EngineRoute) => (!r ? true : canAccessRoute(userRole, userStatus, r));

  return (
    <nav id="nav" ref={navRef} aria-label="Main navigation">
      <div className="nav-mhd">
        <span>Navigation Menu</span>
        <button
          type="button"
          className="nav-mx"
          aria-label="Close sidebar"
          onClick={onCloseMobile}
        >
          ×
        </button>
      </div>
      {menu.map((group) => {
        const isEm = Boolean(group.em);
        return (
          <React.Fragment key={group.t}>
            <div
              className={`m ${isEm ? 'open' : ''}`}
              data-m={group.t}
              onClick={() => {
                if (!isEm) onInactiveModuleClick();
              }}
            >
              <Icon name={group.i} />
              <em>{group.t}</em>
              <Icon name={isEm ? 'cd' : 'cr'} className="chv" />
            </div>

            {isEm &&
              group.k?.map((item) => {
                const isOpen = Boolean(openGroups[item.t]);
                const visibleChildren = item.k?.filter((c) => allowed(c.r)) ?? [];
                const hasChildren = Boolean(item.k?.length);
                if (hasChildren && !visibleChildren.length) return null;
                if (!hasChildren && !allowed(item.r)) return null;
                const isActive = item.r === activeRoute;

                return (
                  <React.Fragment key={item.t}>
                    <div
                      className={`s ${isActive ? 'act' : ''}`}
                      data-r={item.r}
                      data-o={hasChildren ? item.t : undefined}
                      onClick={() => {
                        if (item.r) onSelectRoute(item.r);
                        else if (hasChildren) onToggleGroup(item.t);
                      }}
                    >
                      <Icon name={item.i} />
                      <em>{item.t}</em>
                      {hasChildren && <Icon name={isOpen ? 'cd' : 'cr'} className="chv" />}
                    </div>

                    {hasChildren &&
                      isOpen &&
                      visibleChildren.map((child) => (
                        <div
                          key={child.t}
                          className={`s l2 ${child.r === activeRoute ? 'act' : ''}`}
                          data-r={child.r}
                          onClick={() => {
                            if (child.r) onSelectRoute(child.r);
                          }}
                        >
                          <Icon name={child.i} />
                          <em>{child.t}</em>
                        </div>
                      ))}
                  </React.Fragment>
                );
              })}
          </React.Fragment>
        );
      })}
      <div className="nav-mft">
        <div className="nav-mu">
          <Icon name="user" className="nav-mu-ic" />
          <div className="nav-mu-info">
            <b>{userName}</b>
            {userRoleLabel && <span>{userRoleLabel}</span>}
          </div>
        </div>
        <div className="nav-macts">
          <button
            type="button"
            className="nav-mb"
            onClick={() => {
              onCloseMobile?.();
              onProfileClick?.();
            }}
          >
            <Icon name="user" /> Profile
          </button>
          <button
            type="button"
            className="nav-mb out"
            onClick={() => {
              onCloseMobile?.();
              onSignOut?.();
            }}
          >
            <Icon name="out" /> Logout
          </button>
        </div>
      </div>
    </nav>
  );
};
