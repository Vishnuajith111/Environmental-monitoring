import type { EngineRoute } from '../types/lims';
import type { AccountStatus, ActiveRole, ModuleKey, RoleDefinition, UserRole } from '../types/rbac';

export const ROLE_DEFINITIONS: Record<ActiveRole, RoleDefinition> = {
  administrator: {
    key: 'administrator',
    label: 'Administrator',
    description: 'Manages user accounts, roles, system configuration, master data, and audit oversight.',
    modules: [
      'dashboard',
      'masters',
      'schedules',
      'sampling',
      'incubation',
      'results',
      'review',
      'coa',
      'unscheduled',
      'reports',
      'admin_users',
      'system_config',
      'audit_trail',
    ],
    collections: {
      read: ['*'],
      create: [
        'sites',
        'buildings',
        'departments',
        'rooms',
        'samplingLocations',
        'samplingPoints',
        'samplingMethods',
        'environmentalMonitoringLimits',
        'samplingPlans',
        'systemConfigurations',
        'auditTrail',
      ],
      update: [
        'sites',
        'buildings',
        'departments',
        'rooms',
        'samplingLocations',
        'samplingPoints',
        'samplingMethods',
        'environmentalMonitoringLimits',
        'samplingPlans',
        'userProfiles',
        'systemConfigurations',
      ],
    },
  },
  qa: {
    key: 'qa',
    label: 'QA',
    description: 'Oversees master data, monitoring plans, deviations, investigations, reviews, approvals, and audit trail.',
    modules: [
      'dashboard',
      'masters',
      'schedules',
      'sampling',
      'incubation',
      'results',
      'review',
      'coa',
      'unscheduled',
      'reports',
      'audit_trail',
    ],
    collections: {
      read: ['* (except userProfiles PII)'],
      create: [
        'sites',
        'buildings',
        'departments',
        'rooms',
        'samplingLocations',
        'samplingPoints',
        'samplingMethods',
        'environmentalMonitoringLimits',
        'samplingPlans',
        'deviations',
        'investigations',
        'reviews',
        'approvals',
        'electronicSignatures',
        'auditTrail',
      ],
      update: [
        'sites',
        'buildings',
        'departments',
        'rooms',
        'samplingLocations',
        'samplingPoints',
        'samplingMethods',
        'environmentalMonitoringLimits',
        'samplingPlans',
        'deviations',
        'investigations',
      ],
    },
  },
  qc_microbiology: {
    key: 'qc_microbiology',
    label: 'QC Microbiology',
    description: 'Manages incubation tracking, microbial results entry, deviations, and lab investigations.',
    modules: ['dashboard', 'sampling', 'incubation', 'results', 'reports'],
    collections: {
      read: [
        'sites',
        'buildings',
        'departments',
        'rooms',
        'samplingLocations',
        'samplingPoints',
        'samplingMethods',
        'environmentalMonitoringLimits',
        'samplingPlans',
        'samplingWorksheets',
        'sampleRecords',
        'incubationRecords',
        'microbialResults',
        'deviations',
        'investigations',
      ],
      create: ['incubationRecords', 'microbialResults', 'deviations', 'investigations', 'electronicSignatures', 'auditTrail'],
      update: ['incubationRecords', 'microbialResults', 'deviations', 'investigations'],
    },
  },
  sampling_personnel: {
    key: 'sampling_personnel',
    label: 'Sampling Personnel',
    description: 'Executes scheduled and unscheduled sampling worksheets and logs field sample records.',
    modules: ['dashboard', 'schedules', 'sampling', 'unscheduled', 'reports'],
    collections: {
      read: [
        'sites',
        'buildings',
        'departments',
        'rooms',
        'samplingLocations',
        'samplingPoints',
        'samplingMethods',
        'environmentalMonitoringLimits',
        'samplingPlans',
        'samplingWorksheets',
        'sampleRecords',
        'deviations',
      ],
      create: ['samplingWorksheets', 'sampleRecords', 'deviations', 'electronicSignatures', 'auditTrail'],
      update: ['samplingWorksheets', 'sampleRecords'],
    },
  },
  reviewer: {
    key: 'reviewer',
    label: 'Reviewer',
    description: 'Reviews completed worksheets, microbial results, deviations, investigations, and monitoring reports.',
    modules: ['dashboard', 'sampling', 'incubation', 'results', 'review', 'coa', 'reports'],
    collections: {
      read: [
        'sites',
        'buildings',
        'departments',
        'rooms',
        'samplingLocations',
        'samplingPoints',
        'samplingMethods',
        'environmentalMonitoringLimits',
        'samplingPlans',
        'samplingWorksheets',
        'sampleRecords',
        'incubationRecords',
        'microbialResults',
        'deviations',
        'investigations',
        'reviews',
        'approvals',
        'electronicSignatures',
      ],
      create: ['reviews', 'electronicSignatures', 'auditTrail'],
      update: ['reviews'],
    },
  },
  approver: {
    key: 'approver',
    label: 'Approver',
    description: 'Issues formal approvals and electronic signatures on reviewed records and Environmental COAs.',
    modules: ['dashboard', 'review', 'coa', 'reports', 'audit_trail'],
    collections: {
      read: [
        'sites',
        'buildings',
        'departments',
        'rooms',
        'samplingLocations',
        'samplingPoints',
        'samplingMethods',
        'environmentalMonitoringLimits',
        'samplingPlans',
        'samplingWorksheets',
        'sampleRecords',
        'incubationRecords',
        'microbialResults',
        'deviations',
        'investigations',
        'reviews',
        'approvals',
        'electronicSignatures',
        'auditTrail',
      ],
      create: ['approvals', 'electronicSignatures', 'auditTrail'],
      update: [],
    },
  },
};

export const ALL_ACTIVE_ROLES: ActiveRole[] = [
  'administrator',
  'qa',
  'qc_microbiology',
  'sampling_personnel',
  'reviewer',
  'approver',
];

export const ALL_ACCOUNT_STATUSES: AccountStatus[] = ['pending', 'active', 'suspended', 'inactive'];

export const ROUTE_REQUIRED_MODULE: Record<EngineRoute, ModuleKey> = {
  dash: 'dashboard',
  grade: 'masters',
  loc: 'masters',
  sched: 'schedules',
  sip: 'schedules',
  sini: 'schedules',
  snp: 'schedules',
  scal: 'schedules',
  samp: 'sampling',
  anl: 'results',
  rev: 'review',
  coa: 'coa',
  uns: 'unscheduled',
  coar: 'reports',
  spr: 'reports',
  expr: 'reports',
  incr: 'reports',
  colr: 'reports',
  lhr: 'reports',
  trd: 'reports',
  rdr: 'reports',
};

export function getRoleLabel(role: UserRole | undefined): string {
  if (!role || role === 'pending') return 'Pending Assignment';
  return ROLE_DEFINITIONS[role]?.label ?? 'Pending Assignment';
}

export function canAccessModule(
  role: UserRole | undefined,
  status: AccountStatus | undefined,
  moduleKey: ModuleKey
): boolean {
  if (status !== 'active' || !role || role === 'pending') return false;
  return ROLE_DEFINITIONS[role]?.modules.includes(moduleKey) ?? false;
}

export function canAccessRoute(
  role: UserRole | undefined,
  status: AccountStatus | undefined,
  route: EngineRoute
): boolean {
  const mod = ROUTE_REQUIRED_MODULE[route];
  if (!mod) return false;
  return canAccessModule(role, status, mod);
}

export function isAdminRole(role: UserRole | undefined, status: AccountStatus | undefined): boolean {
  return status === 'active' && role === 'administrator';
}
