/**
 * Explicit boundary catalog separating legacy in-memory DEMO/SEED data inside
 * `src/services/limsEngine.js` from live production Cloud Firestore collections.
 *
 * No pharmaceutical limits, calculation rules, or engine seed records are modified here.
 */
export type DataOrigin = 'legacy_demo_in_memory' | 'firestore_production';

export interface DataSourceEntry {
  name: string;
  origin: DataOrigin;
  location: string;
  notes: string;
}

export const DATA_SOURCE_REGISTRY: DataSourceEntry[] = [
  {
    name: 'Legacy Grades (FDA ISO 5–8/NA, EU Grade A–D)',
    origin: 'legacy_demo_in_memory',
    location: 'src/services/limsEngine.js (db.grades)',
    notes: 'In-memory reference seed retained to preserve existing screens unchanged.',
  },
  {
    name: 'Legacy Locations & Sample Points (SMB-01, OSD-01, QCL-01, PKG-01, WHS-01, UTL-01)',
    origin: 'legacy_demo_in_memory',
    location: 'src/services/limsEngine.js (addPt / db.locs)',
    notes: '20 pre-seeded demo sampling points with sample Alert/Action limits (e.g., Finger Dab >3/>5 CFU/glove, Particle Count >2,800/>3,520 Particles/m3).',
  },
  {
    name: 'Legacy Schedules & Samples (SCH-0001 through SCH-0009)',
    origin: 'legacy_demo_in_memory',
    location: 'src/services/limsEngine.js (mkSch / db.scheds / db.samples)',
    notes: 'Pre-seeded demo schedules and sample lifecycle entries for interactive preview only.',
  },
  {
    name: 'Legacy Monitoring In-Charge User List (APP_USERS)',
    origin: 'legacy_demo_in_memory',
    location: 'src/services/limsEngine.js (APP_USERS)',
    notes: 'Static placeholder names used solely by legacy prototype dropdowns. Not used for authentication or RBAC.',
  },
  {
    name: 'Industry Profile Options (IND / SS)',
    origin: 'legacy_demo_in_memory',
    location: 'src/services/limsEngine.js (IND, SS)',
    notes: 'Static reference options for General, Pharmaceutical, Food & Beverage, Cosmetics, Medical Devices, and Water.',
  },
  {
    name: 'Auth, User Profiles, RBAC & System Config',
    origin: 'firestore_production',
    location: 'Cloud Firestore: /userProfiles, /admins, /systemConfigurations, /auditTrail',
    notes: 'Persistent, verified-auth accounts, role-based access control, and audit logging (no hardcoded users or passwords).',
  },
];

export const DEMO_DATA_COUNT = DATA_SOURCE_REGISTRY.filter(
  (entry) => entry.origin === 'legacy_demo_in_memory'
).length;

export const PRODUCTION_SOURCE_COUNT = DATA_SOURCE_REGISTRY.filter(
  (entry) => entry.origin === 'firestore_production'
).length;
