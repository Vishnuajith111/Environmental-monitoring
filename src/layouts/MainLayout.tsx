import React from 'react';
import { BreadcrumbBar, Header, Sidebar } from '../components';
import { useSidebarCollapse } from '../hooks';
import { limsService } from '../services/limsService';
import { FALLBACK_MENU } from '../services/navigation';
import type { EngineRoute, LimsSnapshot } from '../types/lims';
import type { AccountStatus, UserRole } from '../types/rbac';

interface MainLayoutProps {
  snapshot: LimsSnapshot;
  userName?: string;
  userRoleLabel?: string;
  userRole?: UserRole;
  userStatus?: AccountStatus;
  onIndustryChange?: (value: string) => void;
  onSignOut?: () => void;
  onProfileClick?: () => void;
  onUsersClick?: () => void;
  onAuditClick?: () => void;
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({
  snapshot,
  userName,
  userRoleLabel,
  userRole,
  userStatus,
  onIndustryChange,
  onSignOut,
  onProfileClick,
  onUsersClick,
  onAuditClick,
  children,
}) => {
  const { collapsed, isMobile, mobileOpen, toggle, hidePeek, closeMobile, navRef, hotzoneRef } =
    useSidebarCollapse();
  const menu = limsService.getEngine()?.getMenu() ?? FALLBACK_MENU;

  const handleSelectRoute = (route: EngineRoute) => {
    limsService.navigate(route, false);
    if (isMobile) {
      closeMobile();
    } else if (collapsed) {
      window.setTimeout(hidePeek, 150);
    }
  };

  const handleActionClick = (title: string) => {
    if (title === 'Logout' && onSignOut) {
      void onSignOut();
      return;
    }
    if (title === 'Profile' && onProfileClick) {
      onProfileClick();
      return;
    }
    if (title === 'Users' && onUsersClick) {
      onUsersClick();
      return;
    }
    if (title === 'Activity log' && onAuditClick) {
      onAuditClick();
      return;
    }
    limsService.toast(`${title} – not part of the Environmental Monitoring prototype`);
  };

  return (
    <>
      <Header
        sidebarCollapsed={isMobile ? !mobileOpen : collapsed}
        userName={userName}
        userRole={userRoleLabel}
        onToggleSidebar={toggle}
        onBrandClick={() => {
          limsService.navigate('dash', false);
          if (isMobile) closeMobile();
        }}
        onActionClick={handleActionClick}
      />

      <div id="navhz" ref={hotzoneRef} aria-hidden="true" />
      <div id="navbk" aria-hidden="true" onClick={closeMobile} />

      <div className="wrap">
        <Sidebar
          menu={menu}
          activeRoute={snapshot.route}
          openGroups={snapshot.openGroups}
          userRole={userRole}
          userStatus={userStatus}
          userName={userName}
          userRoleLabel={userRoleLabel}
          navRef={navRef}
          onSelectRoute={handleSelectRoute}
          onToggleGroup={(group) => limsService.toggleMenuGroup(group)}
          onCloseMobile={closeMobile}
          onProfileClick={onProfileClick}
          onSignOut={onSignOut}
          onInactiveModuleClick={() =>
            limsService.toast('Not part of the Environmental Monitoring prototype')
          }
        />

        <main>
          <BreadcrumbBar
            breadcrumbs={snapshot.breadcrumbs}
            industry={snapshot.industry}
            industries={snapshot.industries}
            onIndustryChange={(val) => {
              limsService.setIndustry(val);
              onIndustryChange?.(val);
            }}
          />
          {children}
        </main>
      </div>
    </>
  );
};
