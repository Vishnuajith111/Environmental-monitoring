export type LimsRoute =
  | 'dash'
  | 'grade'
  | 'loc'
  | 'sched'
  | 'sip'
  | 'sini'
  | 'snp'
  | 'scal'
  | 'samp'
  | 'inc'
  | 'anl'
  | 'rev'
  | 'coa'
  | 'uns'
  | 'coar'
  | 'spr'
  | 'expr'
  | 'incr'
  | 'colr'
  | 'lhr'
  | 'trd'
  | 'rdr';

export type EngineRoute = Exclude<LimsRoute, 'inc'>;

export interface MenuSubItem {
  t: string;
  r?: EngineRoute;
  i: string;
  k?: MenuSubItem[];
}

export interface MenuGroup {
  t: string;
  i: string;
  em?: number;
  k?: MenuSubItem[];
}

export interface LimsCounts {
  grades: number;
  locations: number;
  schedules: number;
  samples: number;
  coas: number;
  audit: number;
}

export interface LimsSnapshot {
  route: EngineRoute;
  isNew: boolean;
  industry: string;
  industries: string[];
  openGroups: Record<string, boolean>;
  breadcrumbs: string[];
}

export interface LimsConfirmRequest {
  title: string;
  message: string;
  requireRemark: boolean;
  onConfirm: (remark: string) => void;
  onCancel?: () => void;
}

export interface LimsUiHandlers {
  onConfirm?: ((req: LimsConfirmRequest) => void) | null;
  onToast?: ((message: string) => void) | null;
  onAudit?: ((auditType: string, message: string) => void) | null;
}

export interface LimsNotification {
  id: string;
  kind: 'timer' | 'overdue' | 'due' | 'col';
  sev: 'high' | 'med' | 'low';
  mine?: boolean;
  title: string;
  sub: string;
  meta: string;
  idx?: number;
  ph?: string;
  sch?: string;
  due?: string;
  colIdx?: boolean;
}

export interface LimsQuickResult {
  id: string;
  kind: 'Schedule' | 'Sample' | 'Location' | 'COA';
  title: string;
  sub: string;
  sch?: string;
  due?: string;
  idx?: number;
  locId?: string;
  coaNo?: string;
}

export interface LimsEngineApi {
  go: (route: EngineRoute, isNew?: boolean) => void;
  render: () => void;
  attachObserver: () => void;
  toggleGroup: (group: string) => void;
  setIndustry: (industry: string) => void;
  getIndustries: () => string[];
  toast: (message: string) => void;
  setUiHandlers: (handlers: LimsUiHandlers) => void;
  setUsers: (names: string[], currentName?: string, currentId?: string) => void;
  syncRoute: (route: EngineRoute, isNew?: boolean) => void;
  getSnapshot: () => LimsSnapshot;
  getMenu: () => MenuGroup[];
  getTitles: () => Record<string, string[]>;
  getCounts: () => LimsCounts;
  getNotifications: () => LimsNotification[];
  openNotification: (item: LimsNotification) => void;
  quickSearch: (query: string) => LimsQuickResult[];
  openQuickResult: (item: LimsQuickResult) => void;
  exportState: () => Record<string, unknown>;
  importState: (partial: Record<string, unknown>) => void;
  removeRecord: (
    collection: 'emGrades' | 'emLocations' | 'emSchedules',
    recordId: string
  ) => void;
}

export interface HeaderAction {
  icon: string;
  title: string;
}

export type PageDomain =
  | 'dashboard'
  | 'masters'
  | 'sampling'
  | 'incubation'
  | 'results'
  | 'reports';
