import React, { useEffect, useMemo, useState } from 'react';
import {
  deleteEmRecord,
  listEmRecordsForAdmin,
  listRecentAuditTrail,
  listUserProfiles,
  updateUserRoleAndStatus,
  type EmAdminRecordSummary,
  type EmCollectionName,
} from '../services/firestoreService';
import {
  extractUsername,
  isGmailEmail,
  isUsernameAccountEmail,
} from '../services/authIdentity';
import { limsService } from '../services/limsService';
import {
  ALL_ACCOUNT_STATUSES,
  ALL_ACTIVE_ROLES,
  getRoleLabel,
} from '../services/rbac';
import type { AccountStatus, ActiveRole, UserProfileDoc } from '../types/rbac';
import { ESignatureModal } from './ESignatureModal';

interface UserManagementModalProps {
  actor: UserProfileDoc;
  onClose: () => void;
  onToast: (message: string) => void;
}

const COLLECTION_LABELS: Record<EmCollectionName, string> = {
  emGrades: 'Grade/ISO',
  emLocations: 'Location',
  emSchedules: 'Schedule',
};

export const UserManagementModal: React.FC<UserManagementModalProps> = ({
  actor,
  onClose,
  onToast,
}) => {
  const [tab, setTab] = useState<'users' | 'data' | 'audit'>('users');
  const [users, setUsers] = useState<UserProfileDoc[]>([]);
  const [auditRows, setAuditRows] = useState<Array<Record<string, unknown>>>([]);
  const [dataRows, setDataRows] = useState<EmAdminRecordSummary[]>([]);
  const [dataFilter, setDataFilter] = useState<'all' | EmCollectionName>('all');
  const [dataQuery, setDataQuery] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<EmAdminRecordSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [savingUid, setSavingUid] = useState<string | null>(null);
  const [drafts, setDrafts] = useState<
    Record<string, { role: ActiveRole; status: AccountStatus; department: string; employeeId: string }>
  >({});

  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([listUserProfiles(), listRecentAuditTrail(), listEmRecordsForAdmin()])
      .then(([uList, aList, dList]) => {
        if (!active) return;
        setUsers(uList);
        setAuditRows(aList);
        setDataRows(dList);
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
        onToast('Unable to load admin records: ' + (err instanceof Error ? err.message : String(err)));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [onToast]);

  const filteredDataRows = useMemo(() => {
    const q = dataQuery.trim().toLowerCase();
    return dataRows.filter((row) => {
      if (dataFilter !== 'all' && row.collection !== dataFilter) return false;
      if (!q) return true;
      return (
        row.recordId.toLowerCase().includes(q) ||
        row.label.toLowerCase().includes(q) ||
        row.status.toLowerCase().includes(q) ||
        COLLECTION_LABELS[row.collection].toLowerCase().includes(q)
      );
    });
  }, [dataRows, dataFilter, dataQuery]);

  const handleSave = async (target: UserProfileDoc) => {
    const draft = drafts[target.uid];
    if (!draft) return;
    if (draft.role === 'administrator' && !isGmailEmail(target.email)) {
      onToast('Only verified Gmail accounts can be assigned the Administrator role.');
      return;
    }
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
      const label = isUsernameAccountEmail(target.email)
        ? extractUsername(target.email)
        : target.email;
      onToast(`Updated ${label} (${getRoleLabel(draft.role)}, ${draft.status})`);
    } catch (err) {
      onToast('Update failed: ' + (err instanceof Error ? err.message : String(err)));
    } finally {
      setSavingUid(null);
    }
  };

  const handleConfirmDelete = async ({ meaning, comments }: { meaning: string; comments: string }) => {
    if (!deleteTarget) return;
    const target = deleteTarget;
    await deleteEmRecord(actor, target, {
      meaning,
      reason: comments,
    });
    limsService.removeRecord(target.collection, target.recordId);
    setDataRows((prev) =>
      prev.filter((r) => !(r.collection === target.collection && r.docId === target.docId))
    );
    setDeleteTarget(null);
    try {
      const updatedAudit = await listRecentAuditTrail();
      setAuditRows(updatedAudit);
    } catch {
      // Audit refresh is non-fatal
    }
    onToast(`Removed ${COLLECTION_LABELS[target.collection]} "${target.label}" and logged to Audit Trail.`);
  };

  return (
    <>
      <div className="ov" role="dialog" aria-modal="true" aria-label="User and Role Management">
        <div className="md" style={{ width: 'min(980px, 95vw)' }}>
          <h3>User Profiles, Data Management &amp; Audit Trail</h3>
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
                className={`tab ${tab === 'data' ? 'on' : ''}`}
                style={{ border: 0 }}
                onClick={() => setTab('data')}
              >
                Data Management <i>{dataRows.length}</i>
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
                      const canBeAdmin = isGmailEmail(u.email);
                      const usernameOnly = isUsernameAccountEmail(u.email);
                      const roleOptions = canBeAdmin
                        ? ALL_ACTIVE_ROLES
                        : ALL_ACTIVE_ROLES.filter((r) => r !== 'administrator');
                      const draft = drafts[u.uid] || {
                        role: u.role === 'pending' ? 'sampling_personnel' : u.role,
                        status: u.status,
                        department: u.department || '',
                        employeeId: u.employeeId || '',
                      };
                      const safeRole =
                        !canBeAdmin && draft.role === 'administrator'
                          ? 'sampling_personnel'
                          : draft.role;
                      return (
                        <tr key={u.uid}>
                          <td>
                            <b>{u.displayName}</b>
                            <div className="sm2">
                              {usernameOnly
                                ? `Username: ${extractUsername(u.email)} (Standard user only)`
                                : u.email}
                            </div>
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
                              value={safeRole}
                              onChange={(e) =>
                                setDrafts((prev) => ({
                                  ...prev,
                                  [u.uid]: { ...draft, role: e.target.value as ActiveRole },
                                }))
                              }
                            >
                              {roleOptions.map((r) => (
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
            ) : tab === 'data' ? (
              <div>
                <div
                  style={{
                    display: 'flex',
                    gap: 10,
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    marginBottom: 12,
                  }}
                >
                  <select
                    className="i"
                    style={{ maxWidth: 180 }}
                    value={dataFilter}
                    onChange={(e) => setDataFilter(e.target.value as 'all' | EmCollectionName)}
                    aria-label="Filter record type"
                  >
                    <option value="all">All Record Types</option>
                    <option value="emGrades">Grade/ISO</option>
                    <option value="emLocations">Locations</option>
                    <option value="emSchedules">Schedules</option>
                  </select>
                  <input
                    className="i"
                    style={{ flex: '1 1 220px' }}
                    placeholder="Search by ID, name, or status…"
                    value={dataQuery}
                    onChange={(e) => setDataQuery(e.target.value)}
                  />
                </div>
                <div className="sm2" style={{ marginBottom: 10 }}>
                  Removing a saved record requires your Electronic Signature and permanently logs the action in the Audit Trail. Audit Trail and Signature records cannot be deleted.
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table>
                    <thead>
                      <tr>
                        <th>Type</th>
                        <th>Record</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredDataRows.map((row) => (
                        <tr key={`${row.collection}:${row.docId}`}>
                          <td>{COLLECTION_LABELS[row.collection]}</td>
                          <td>
                            <b>{row.label}</b>
                            <div className="sm2">{row.recordId}</div>
                          </td>
                          <td>{row.status}</td>
                          <td>
                            <button
                              type="button"
                              className="btn sm rd"
                              onClick={() => setDeleteTarget(row)}
                            >
                              Remove
                            </button>
                          </td>
                        </tr>
                      ))}
                      {!filteredDataRows.length && (
                        <tr>
                          <td colSpan={4} className="empty">
                            No saved Master or Schedule records match this filter.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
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

      {deleteTarget && (
        <ESignatureModal
          actor={actor}
          title="Electronic Signature"
          entitySummary={`Remove ${COLLECTION_LABELS[deleteTarget.collection]}: ${deleteTarget.label} (${deleteTarget.recordId})`}
          defaultMeaning="Authorized removal of unwanted master or schedule record"
          reasonLabel="Remark for Change"
          confirmLabel="Sign"
          requireReason
          onConfirm={handleConfirmDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </>
  );
};
