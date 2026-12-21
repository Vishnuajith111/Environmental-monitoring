import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AccessPendingView,
  AuthGate,
  ConfirmationModal,
  ErrorBoundary,
  UserManagementModal,
} from './components';
import { useAuth, useLimsState } from './hooks';
import { MainLayout } from './layouts/MainLayout';
import { DashboardPage } from './pages/Dashboard';
import { GradePage, LocationPage, SchedulePage, UnscheduledPage } from './pages/Masters';
import { ReportsPage } from './pages/Reports';
import { CoaPage, ReviewApprovalPage, SampleLoggingPage } from './pages/Results';
import {
  SamplingPage,
  ScheduleCalendarPage,
  ScheduleInProcessPage,
  SchedulesInitiatedPage,
} from './pages/Sampling';
import { firebaseMeta } from './services/firebase';
import {
  loadSystemIndustryConfig,
  saveSystemIndustryConfig,
} from './services/firestoreService';
import { limsService } from './services/limsService';
import { canAccessRoute, getRoleLabel, isAdminRole } from './services/rbac';
import type { EngineRoute } from './types/lims';
import type { UserProfileDoc } from './types/rbac';

function renderRoutePage(route: EngineRoute, isNew: boolean): React.ReactElement {
  switch (route) {
    case 'dash':
      return <DashboardPage />;
    case 'grade':
      return <GradePage isNew={isNew} />;
    case 'loc':
      return <LocationPage isNew={isNew} />;
    case 'sched':
      return <SchedulePage isNew={isNew} />;
    case 'uns':
      return <UnscheduledPage isNew={isNew} />;
    case 'sip':
      return <ScheduleInProcessPage />;
    case 'sini':
      return <SchedulesInitiatedPage />;
    case 'scal':
      return <ScheduleCalendarPage />;
    case 'samp':
      return <SamplingPage />;
    case 'anl':
      return <SampleLoggingPage />;
    case 'rev':
      return <ReviewApprovalPage />;
    case 'coa':
      return <CoaPage />;
    case 'coar':
    case 'spr':
    case 'expr':
    case 'incr':
    case 'colr':
    case 'lhr':
    case 'trd':
    case 'rdr':
      return <ReportsPage route={route} />;
    default:
      return <DashboardPage />;
  }
}

const AuthenticatedWorkspace: React.FC<{
  profile: UserProfileDoc;
  onSignOut: () => void;
}> = ({ profile, onSignOut }) => {
  const snapshot = useLimsState();
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [confirmMessage, setConfirmMessage] = useState<string | null>(null);
  const loadedCfgRef = useRef<string | null>(null);

  useEffect(() => {
    if (loadedCfgRef.current === profile.uid) return;
    loadedCfgRef.current = profile.uid;
    let active = true;

    loadSystemIndustryConfig()
      .then((industry) => {
        if (!active || !industry) return;
        limsService.importState({ industry });
      })
      .catch(() => {
        // System configuration not yet created; keep default industry profile
      });

    return () => {
      active = false;
    };
  }, [profile.uid]);

  const handleIndustryChange = useCallback(
    (industry: string) => {
      if (!isAdminRole(profile.role, profile.status)) {
        return;
      }
      saveSystemIndustryConfig(profile, industry).catch((err) => {
        console.error('Unable to persist industry setting:', err);
      });
    },
    [profile]
  );

  const handleProfileClick = useCallback(() => {
    limsService.toast(
      `${profile.displayName} (${profile.email}) · ${getRoleLabel(profile.role)} · ${firebaseMeta.region}`
    );
  }, [profile]);

  const handleUsersClick = useCallback(() => {
    if (!isAdminRole(profile.role, profile.status)) {
      limsService.toast('Administrator permission is required to manage users and roles.');
      return;
    }
    setAdminModalOpen(true);
  }, [profile]);

  const handleAuditClick = useCallback(() => {
    if (!['administrator', 'qa', 'approver'].includes(profile.role)) {
      limsService.toast('Audit trail access is restricted to Administrator, QA, and Approver roles.');
      return;
    }
    if (isAdminRole(profile.role, profile.status)) {
      setAdminModalOpen(true);
    } else {
      limsService.toast('Audit trail is active in Cloud Firestore (/auditTrail).');
    }
  }, [profile]);

  const routeAllowed = canAccessRoute(profile.role, profile.status, snapshot.route);

  return (
    <>
      <MainLayout
        snapshot={snapshot}
        userName={profile.displayName}
        userRoleLabel={getRoleLabel(profile.role)}
        userRole={profile.role}
        userStatus={profile.status}
        onIndustryChange={handleIndustryChange}
        onSignOut={onSignOut}
        onProfileClick={handleProfileClick}
        onUsersClick={handleUsersClick}
        onAuditClick={handleAuditClick}
      >
        {routeAllowed ? (
          renderRoutePage(snapshot.route, snapshot.isNew)
        ) : (
          <div className="pg">
            <div className="pt">
              <h1>Access Restricted</h1>
            </div>
            <div
              style={{
                background: '#fdf2f2',
                border: '1px solid #f5c2c7',
                borderLeft: '4px solid #c92a2a',
                padding: '16px 20px',
                borderRadius: 3,
                maxWidth: 640,
              }}
            >
              Your assigned role (<b>{getRoleLabel(profile.role)}</b>) does not have permission to
              open this module. Contact an Administrator if you require additional access.
            </div>
          </div>
        )}
      </MainLayout>

      {adminModalOpen && (
        <UserManagementModal
          actor={profile}
          onClose={() => setAdminModalOpen(false)}
          onToast={(m) => setConfirmMessage(m)}
        />
      )}

      {confirmMessage && (
        <ConfirmationModal
          message={confirmMessage}
          onClose={() => setConfirmMessage(null)}
        />
      )}
    </>
  );
};

export const App: React.FC = () => {
  const {
    user,
    profile,
    authReady,
    busy,
    authError,
    authNotice,
    signInWithEmail,
    registerWithEmail,
    resetPassword,
    resendVerification,
    refreshSession,
    signInWithGoogle,
    signOutUser,
  } = useAuth();

  if (!authReady || !user) {
    return (
      <ErrorBoundary>
        <AuthGate
          loading={!authReady || busy}
          error={authError}
          notice={authNotice}
          onSignInEmail={(e, p) => void signInWithEmail(e, p)}
          onRegisterEmail={(n, e, p) => void registerWithEmail(n, e, p)}
          onResetPassword={(e) => void resetPassword(e)}
          onSignInGoogle={() => void signInWithGoogle()}
        />
      </ErrorBoundary>
    );
  }

  const isVerified = user.emailVerified;
  const isActive = profile && profile.status === 'active' && profile.role !== 'pending';

  if (!isVerified || !isActive) {
    return (
      <ErrorBoundary>
        <AccessPendingView
          uid={user.uid}
          email={user.email || ''}
          emailVerified={isVerified}
          profile={profile}
          busy={busy}
          notice={authNotice}
          error={authError}
          onResendVerification={() => void resendVerification()}
          onRefresh={() => void refreshSession()}
          onSignOut={() => void signOutUser()}
        />
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary>
      <AuthenticatedWorkspace profile={profile} onSignOut={() => void signOutUser()} />
    </ErrorBoundary>
  );
};

export default App;
