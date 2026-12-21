import React, { useEffect, useState } from 'react';
import {
  listRecentAuditTrail,
  listUserProfiles,
  updateUserRoleAndStatus,
} from '../services/firestoreService';
import {
  ALL_ACCOUNT_STATUSES,
  ALL_ACTIVE_ROLES,
  getRoleLabel,
} from '../services/rbac';
import type { AccountStatus, ActiveRole, UserProfileDoc } from '../types/rbac';

interface UserManagementModalProps {
  actor: UserProfileDoc;
  onClose: () => void;
  onToast: (message: string) => void;
}

export const UserManagementModal: React.FC<UserManagementModalProps> = ({
  actor,
  onClose,
  onToast,
}) => {
  const [tab, setTab] = useState<'users' | 'audit'>('users');
  const [users, setUsers] = useState<UserProfileDoc[]>([]);
  const [auditRows, setAuditRows] = useState<Array<Record<string, unknown>>>([]);
  const [loading, setLoading] = useState(true);
  const [savingUid, setSavingUid] = useState<string | null>(null);
  const [drafts, setDrafts] = useState<
    Record<string, { role: ActiveRole; status: AccountStatus; department: string; employeeId: string }>
  >({});

  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([listUserProfiles(), listRecentAuditTrail()])
      .then(([uList, aList]) => {
        if (!active) return;
        setUsers(uList);
        setAuditRows(aList);
        const initDrafts: Record<
          string,
          { role: ActiveRole; status: AccountStatus; department: string; employeeId: string }
        > = {};
        uList.forEach((u) => {
          initDrafts[u.uid] = {
            role: u.role === 'pending' ? 'sampling_personnel' : u.role,
            status: u.status,
            department: u.department || '',
            employeeId: u.employeeId || '',
          };
        });
        setDrafts(initDrafts);
      })
      .catch((err) => {
        onToast('Unable to load user directory: ' + (err instanceof Error ? err.message : String(err)));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [onToast]);

  const handleSave = async (target: UserProfileDoc) => {
    const draft = drafts[target.uid];
    if (!draft) return;
    setSavingUid(target.uid);
    try {
      await updateUserRoleAndStatus(actor, target, {
        role: draft.role,
        status: draft.status,
        department: draft.department,
        employeeId: draft.employeeId,
        reason: `Role/status updated by ${actor.email}`,
      });
      setUsers((prev) =>
        prev.map((u) =>
          u.uid === target.uid
            ? {
                ...u,
                role: draft.role,
                status: draft.status,
                department: draft.department,
                employeeId: draft.employeeId,
              }
            : u
        )
      );
      onToast(`Updated ${target.email} (${getRoleLabel(draft.role)}, ${draft.status})`);
    } catch (err) {
      onToast('Update failed: ' + (err instanceof Error ? err.message : String(err)));
    } finally {
      setSavingUid(null);
    }
  };

  return (
    <div className="ov" role="dialog" aria-modal="true" aria-label="User and Role Management">
      <div className="md" style={{ width: 'min(980px, 95vw)' }}>
        <h3>User Profiles, Roles &amp; Audit Trail</h3>
        <div className="bd">
          <div className="tabs">
            <button
              type="button"
              className={`tab ${tab === 'users' ? 'on' : ''}`}
              style={{ border: 0 }}
              onClick={() => setTab('users')}
            >
              User Profiles <i>{users.length}</i>
            </button>
            <button
              type="button"
              className={`tab ${tab === 'audit' ? 'on' : ''}`}
              style={{ border: 0 }}
              onClick={() => setTab('audit')}
            >
              Audit Trail <i>{auditRows.length}</i>
            </button>
          </div>

          {loading ? (
            <div className="empty">Loading records from Cloud Firestore…</div>
          ) : tab === 'users' ? (
            <div style={{ overflowX: 'auto' }}>
              <table>
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Employee ID</th>
                    <th>Department</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => {
                    const draft = drafts[u.uid] || {
                      role: u.role === 'pending' ? 'sampling_personnel' : u.role,
                      status: u.status,
                      department: u.department || '',
                      employeeId: u.employeeId || '',
                    };
                    return (
                      <tr key={u.uid}>
                        <td>
                          <b>{u.displayName}</b>
                          <div className="sm2">{u.email}</div>
                        </td>
                        <td>
                          <input
                            className="i"
                            style={{ minWidth: 90 }}
                            value={draft.employeeId}
                            onChange={(e) =>
                              setDrafts((prev) => ({
                                ...prev,
                                [u.uid]: { ...draft, employeeId: e.target.value },
                              }))
                            }
                          />
                        </td>
                        <td>
                          <input
                            className="i"
                            style={{ minWidth: 110 }}
                            value={draft.department}
                            onChange={(e) =>
                              setDrafts((prev) => ({
                                ...prev,
                                [u.uid]: { ...draft, department: e.target.value },
                              }))
                            }
                          />
                        </td>
                        <td>
                          <select
                            className="i"
                            value={draft.role}
                            onChange={(e) =>
                              setDrafts((prev) => ({
                                ...prev,
                                [u.uid]: { ...draft, role: e.target.value as ActiveRole },
                              }))
                            }
                          >
                            {ALL_ACTIVE_ROLES.map((r) => (
                              <option key={r} value={r}>
                                {getRoleLabel(r)}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td>
                          <select
                            className="i"
                            value={draft.status}
                            onChange={(e) =>
                              setDrafts((prev) => ({
                                ...prev,
                                [u.uid]: { ...draft, status: e.target.value as AccountStatus },
                              }))
                            }
                          >
                            {ALL_ACCOUNT_STATUSES.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td>
                          <button
                            type="button"
                            className="btn sm"
                            disabled={savingUid === u.uid}
                            onClick={() => void handleSave(u)}
                          >
                            {savingUid === u.uid ? 'Saving…' : 'Save'}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                  {!users.length && (
                    <tr>
                      <td colSpan={6} className="empty">
                        No user profiles found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table>
                <thead>
                  <tr>
                    <th>Action</th>
                    <th>Entity</th>
                    <th>Actor</th>
                    <th>Summary</th>
                  </tr>
                </thead>
                <tbody>
                  {auditRows.map((row) => (
                    <tr key={String(row.id)}>
                      <td>{String(row.action || '')}</td>
                      <td>
                        {String(row.entityType || '')}
                        <div className="sm2">{String(row.entityId || '')}</div>
                      </td>
                      <td>
                        {String(row.actorEmail || '')}
                        <div className="sm2">{String(row.actorRole || '')}</div>
                      </td>
                      <td>{String(row.summary || '')}</td>
                    </tr>
                  ))}
                  {!auditRows.length && (
                    <tr>
                      <td colSpan={4} className="empty">
                        No audit trail entries recorded yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
        <div className="ft">
          <button type="button" className="btn g" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
