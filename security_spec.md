# Security Specification — Lab Iconics LIMS-ELN (Environmental Monitoring)

## 1. Data Invariants
1. **Identity Isolation**: Every user profile and workspace document under `/users/{userId}/...` belongs strictly to `{userId}` (`ownerId == request.auth.uid == userId`). Non-owners cannot read or list another user's records or PII (`email`, `displayName`).
2. **Verified Identity**: All read/write access requires `request.auth != null && request.auth.token.email_verified == true`.
3. **Immutable Ownership & Timestamps**: `ownerId`, `uid`, and `createdAt` cannot be modified after creation. `createdAt` on create and `updatedAt` on update must equal `request.time`.
4. **No Self-Assigned Privileges**: Users creating `/users/{userId}` can only assign `role: "analyst"`. Role promotion requires a verified admin.
5. **Append-Only Audit Trail**: `/users/{userId}/auditLogs/{auditId}` allows `create` and owner-scoped `get`/`list` only. `update` and `delete` are permanently denied for non-admins.
6. **Terminal State Locking**: Once a `schedule` is `Terminated` or a `coa` is `Approved` or `Rejected`, non-admin clients cannot modify it further.
7. **Strict Schema & ID Guards**: Every document ID must match `^[a-zA-Z0-9_\-]+$` (`size <= 128`). Every string field has strict `.size()` bounds. No shadow/ghost keys are allowed.
8. **Zero Blanket List Queries**: Every `allow list` rule enforces both `isOwner(userId)` on the bound path wildcard and `resource.data.ownerId == request.auth.uid`.

## 2. Dirty Dozen Attack Payloads (Expected: `PERMISSION_DENIED`)
1. **Unauthenticated read**: `GET /users/u1/grades/g1` with `auth = null`.
2. **Unverified email write**: `CREATE /users/u1/grades/g1` with `email_verified = false`.
3. **Admin email spoofing**: `GET /users/u2` with `email = "vishnuajith0@gmail.com"` and `email_verified = false`.
4. **Self-assigned admin role**: `CREATE /users/u1` with `{ role: "admin", ... }`.
5. **Role escalation update**: `UPDATE /users/u1` modifying `role` from `"analyst"` to `"admin"`.
6. **Cross-tenant PII read**: `GET /users/u2` signed in as `u1`.
7. **Owner ID spoofing**: `CREATE /users/u1/grades/g1` with `{ ownerId: "u2", ... }`.
8. **Shadow/ghost field injection**: `CREATE /users/u1/grades/g1` adding `{ isVerified: true }`.
9. **ID poisoning**: `CREATE /users/u1/grades/bad$id%20name` or 200-char document ID.
10. **Client-forged timestamp**: `CREATE /users/u1/auditLogs/a1` with `createdAt = "2020-01-01T00:00:00Z"` instead of `request.time`.
11. **Audit log tampering**: `UPDATE` or `DELETE /users/u1/auditLogs/a1` as owner `u1`.
12. **Terminal state mutation / value poisoning**: `UPDATE /users/u1/schedules/s1` when existing `status == "Terminated"`, or setting `name` to a 5,000-character string.
