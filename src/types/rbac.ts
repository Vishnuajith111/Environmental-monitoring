export type UserRole =
  | 'pending'
  | 'administrator'
  | 'qa'
  | 'qc_microbiology'
  | 'sampling_personnel'
  | 'reviewer'
  | 'approver';

export type ActiveRole = Exclude<UserRole, 'pending'>;

export type AccountStatus = 'pending' | 'active' | 'suspended' | 'inactive';

export type ModuleKey =
  | 'dashboard'
  | 'masters'
  | 'schedules'
  | 'sampling'
  | 'incubation'
  | 'results'
  | 'review'
  | 'coa'
  | 'unscheduled'
  | 'reports'
  | 'admin_users'
  | 'system_config'
  | 'audit_trail';

export interface UserProfileDoc {
  uid: string;
  email: string;
  displayName: string;
  employeeId?: string;
  department?: string;
  photoURL?: string;
  role: UserRole;
  status: AccountStatus;
  createdBy: string;
  createdDate: unknown;
  modifiedBy: string;
  modifiedDate: unknown;
}

export interface RoleDefinition {
  key: ActiveRole;
  label: string;
  description: string;
  modules: ModuleKey[];
  collections: {
    read: string[];
    create: string[];
    update: string[];
  };
}

export type CollectionName =
  | 'sites'
  | 'buildings'
  | 'departments'
  | 'rooms'
  | 'samplingLocations'
  | 'samplingPoints'
  | 'samplingMethods'
  | 'environmentalMonitoringLimits'
  | 'samplingPlans'
  | 'samplingWorksheets'
  | 'sampleRecords'
  | 'incubationRecords'
  | 'microbialResults'
  | 'deviations'
  | 'investigations'
  | 'reviews'
  | 'approvals'
  | 'electronicSignatures'
  | 'auditTrail'
  | 'userProfiles'
  | 'systemConfigurations';
