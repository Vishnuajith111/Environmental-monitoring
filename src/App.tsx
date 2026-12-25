import React, { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import {
  AccessPendingView,
  AuthGate,
  ConfirmationModal,
  ErrorBoundary,
  ESignatureModal,
} from './components';

const UserManagementModal = lazy(() =>
  import('./components/UserManagementModal').then((m) => ({
    default: m.UserManagementModal,
  }))
);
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
  SchedulesNotPerformedPage,
} from './pages/Sampling';
import { firebaseMeta } from './services/firebase';
import {
  listUserProfiles,
  loadActiveInchargeDirectory,
  loadEmMastersAndSchedules,
  loadSystemIndustryConfig,
  recordEngineSignatureAndAudit,
  saveEmMastersAndSchedules,
  saveSystemIndustryConfig,
  syncActiveInchargeDirectory,
  writeAuditTrailEntry,
} from './services/firestoreService';
import {
  formatAccountLabel,
  isUsernameAccountEmail,
} from './services/authIdentity';
import { limsService } from './services/limsService';
import { canAccessRoute, getRoleLabel, isAdminRole } from './services/rbac';
import type { EngineRoute, LimsConfirmRequest } from './types/lims';
import type { UserProfileDoc } from './types/rbac';

function stripHtmlToText(raw: string): string {
  if (!raw) return '';
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(raw, 'text/html');
    return (doc.body.textContent || '').replace(/\s+/g, ' ').trim();
  } catch {
    return raw.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  }
}

const VALIDATION_TOAST_RE =
  /\b(required|mandatory|cannot|must\b|invalid|already exists|already used|not allowed|exceeds|blocked|not part|restricted|no changes to save|no method is approved|no unsubmitted|no active|all active|nothing selected|nothing to download|no additional filters|assign a monitoring in-charge|schedule is on hold|complete the previous|complete every item|answer every item|use delete on|at least one|enter (?:a |the |schedule|monitoring|reason|date|unscheduled|valid)|select (?:a |the |at least|building|frequency|due date)|add at least|in the past|after to date|before (?:the |sampling|incubation|due|start)|was skipped|permission is required|click save changes)\b/i;

function isValidationToast(text: string): boolean {
  const plain = text.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  return VALIDATION_TOAST_RE.test(plain);
}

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
    case 'snp':
      return <SchedulesNotPerformedPage />;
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
  const [confirmVariant, setConfirmVariant] = useState<'success' | 'warning'>('success');
  const [confirmReq, setConfirmReq] = useState<LimsConfirmRequest | null>(null);
  const [confirmSeq, setConfirmSeq] = useState(0);
  const activeConfirmRef = useRef<LimsConfirmRequest | null>(null);
  const loadedCfgRef = useRef<string | null>(null);
  const syncTimerRef = useRef<number | null>(null);
  const routeRef = useRef<EngineRoute>(snapshot.route);

  useEffect(() => {
    routeRef.current = snapshot.route;
  }, [snapshot.route]);

  const refreshActiveUsers = useCallback(async () => {
    try {
      if (isAdminRole(profile.role, profile.status)) {
        const profiles = await listUserProfiles();
        const names = await syncActiveInchargeDirectory(profile, profiles);
        limsService.setUsers(
          names.length ? names : [profile.displayName],
          profile.displayName,
          profile.email
        );
      } else {
        const names = await loadActiveInchargeDirectory();
        limsService.setUsers(
          names.length ? names : [profile.displayName],
          profile.displayName,
          profile.email
        );
      }
      limsService.refresh();
    } catch {
      limsService.setUsers([profile.displayName], profile.displayName, profile.email);
    }
  }, [profile]);

  const scheduleMastersSync = useCallback(() => {
    if (!['administrator', 'qa'].includes(profile.role) || profile.status !== 'active') {
      return;
    }
    if (syncTimerRef.current !== null) {
      window.clearTimeout(syncTimerRef.current);
    }
    syncTimerRef.current = window.setTimeout(() => {
      syncTimerRef.current = null;
      const exported = limsService.exportState();
      if (!exported) return;
      saveEmMastersAndSchedules(profile, exported).catch((err) => {
        console.error('Unable to sync Masters/Schedules to Firestore:', err);
      });
    }, 1200);
  }, [profile]);

  // Connect official Lab Iconics modals & Firestore audit/sync hooks to limsEngine
  useEffect(() => {
    limsService.setUiHandlers({
      onToast: (message) => {
        const raw = String(message ?? '');
        const safeBold = raw
          .replace(/<(?!\/?b\b)[^>]*>/gi, ' ')
          .replace(/\s+/g, ' ')
          .trim();
        const text = safeBold || raw;
        setConfirmVariant(isValidationToast(text) ? 'warning' : 'success');
        setConfirmMessage(text);
      },
      onConfirm: (req) => {
        activeConfirmRef.current = req;
        setConfirmSeq((n) => n + 1);
        setConfirmReq(req);
      },
      onAudit: (auditType, message) => {
        const cleanMsg = stripHtmlToText(message) || message;
        writeAuditTrailEntry(profile, {
          entityType: auditType || 'EnvironmentalMonitoring',
          entityId: routeRef.current || 'workspace',
          action: auditType || 'Event',
          summary: cleanMsg,
        }).catch(() => {
          // Best-effort remote audit log so local workflow never stalls
        });

        if (auditType === 'Setup' || auditType === 'Schedule') {
          scheduleMastersSync();
        }
      },
    });

    return () => {
      if (syncTimerRef.current !== null) {
        window.clearTimeout(syncTimerRef.current);
        syncTimerRef.current = null;
      }
      limsService.setUiHandlers({
        onToast: null,
        onConfirm: null,
        onAudit: null,
      });
    };
  }, [profile, scheduleMastersSync]);

  // Load persisted industry config, real active users, and Masters/Schedules in ONE parallel pass
  useEffect(() => {
    if (loadedCfgRef.current === profile.uid) return;
    loadedCfgRef.current = profile.uid;
    let active = true;

    const usersPromise = isAdminRole(profile.role, profile.status)
      ? listUserProfiles().then((profiles) => syncActiveInchargeDirectory(profile, profiles))
      : loadActiveInchargeDirectory();

    Promise.allSettled([
      loadSystemIndustryConfig(),
      usersPromise,
      loadEmMastersAndSchedules(),
    ]).then(([indRes, usersRes, emRes]) => {
      if (!active) return;

      const names =
        usersRes.status === 'fulfilled' && usersRes.value.length
          ? usersRes.value
          : [profile.displayName];
      limsService.setUsers(names, profile.displayName, profile.email);

      const partial: Record<string, unknown> = {};
      if (indRes.status === 'fulfilled' && indRes.value) {
        partial.industry = indRes.value;
      }
      if (emRes.status === 'fulfilled' && emRes.value) {
        const data = emRes.value;
        if (data.grades.length) partial.grades = data.grades;
        if (data.locs.length) partial.locs = data.locs;
        if (data.scheds.length) partial.scheds = data.scheds;
        if (Object.keys(data.incharge).length) partial.incharge = data.incharge;
      }

      if (Object.keys(partial).length) {
        limsService.importState(partial); // calls render() once
      } else {
        limsService.refresh();
      }
    });

    return () => {
      active = false;
    };
  }, [profile]);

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
    setConfirmMessage(
      `${profile.displayName} (${formatAccountLabel(profile.email)}) · ${getRoleLabel(profile.role)} · ${firebaseMeta.region}`
    );
  }, [profile]);

  const handleUsersClick = useCallback(() => {
    if (!isAdminRole(profile.role, profile.status)) {
      setConfirmVariant('warning');
      setConfirmMessage('Administrator permission is required to manage users and roles.');
      return;
    }
    setAdminModalOpen(true);
  }, [profile]);

  const handleAuditClick = useCallback(() => {
    if (!['administrator', 'qa', 'approver'].includes(profile.role)) {
      setConfirmVariant('warning');
      setConfirmMessage(
        'Audit trail access is restricted to Administrator, QA, and Approver roles.'
      );
      return;
    }
    if (isAdminRole(profile.role, profile.status)) {
      setAdminModalOpen(true);
    } else {
      setConfirmVariant('success');
      setConfirmMessage('Audit trail is active in Cloud Firestore.');
    }
  }, [profile]);

  const handleESignCancel = useCallback(() => {
    const req = activeConfirmRef.current;
    activeConfirmRef.current = null;
    setConfirmReq(null);
    req?.onCancel?.();
  }, []);

  const handleESignConfirm = useCallback(
    async ({ meaning, comments }: { meaning: string; comments: string }) => {
      const req = activeConfirmRef.current;
      if (!req) return;
      const summary = stripHtmlToText(req.message) || req.title;
      await recordEngineSignatureAndAudit(profile, {
        entityType: 'EnvironmentalMonitoring',
        entityId: routeRef.current || 'workspace',
        meaning,
        reason: comments || undefined,
        summary,
      });
      if (activeConfirmRef.current !== req) return;
      activeConfirmRef.current = null;
      setConfirmReq(null);
      req.onConfirm(comments);
      scheduleMastersSync();
    },
    [profile, scheduleMastersSync]
  );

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
        <Suspense fallback={null}>
          <UserManagementModal
            actor={profile}
            onClose={() => {
              setAdminModalOpen(false);
              void refreshActiveUsers();
            }}
            onToast={(m) => setConfirmMessage(m)}
          />
        </Suspense>
      )}

      {confirmReq && (
        <ESignatureModal
          key={confirmSeq}
          actor={profile}
          title={confirmReq.title || 'Electronic Signature'}
          entitySummary={stripHtmlToText(confirmReq.message) || 'Controlled workflow action'}
          defaultMeaning="Authorized Environmental Monitoring action"
          requireReason={confirmReq.requireRemark}
          onConfirm={handleESignConfirm}
          onCancel={handleESignCancel}
        />
      )}

      {confirmMessage && !confirmReq && (
        <ConfirmationModal
          message={confirmMessage}
          variant={confirmVariant}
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

  const usernameOnly = isUsernameAccountEmail(user.email);
  const isVerified = usernameOnly ? true : user.emailVerified;
  const isActive =
    profile &&
    profile.status === 'active' &&
    profile.role !== 'pending' &&
    (!usernameOnly || profile.role !== 'administrator');

  if (!isVerified || !isActive) {
    return (
      <ErrorBoundary>
        <AccessPendingView
          uid={user.uid}
          email={user.email || ''}
          emailVerified={user.emailVerified}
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
