import type {
  EngineRoute,
  LimsCounts,
  LimsNotification,
  LimsQuickResult,
  LimsSnapshot,
  LimsUiHandlers,
} from '../types/lims';
import { getLimsEngine, initLimsEngine, mountLimsPage, subscribeLims } from './limsEngine.js';

export const limsService = {
  init: () => initLimsEngine(),
  getEngine: () => getLimsEngine(),
  subscribe: (listener: (snapshot: LimsSnapshot) => void) => subscribeLims(listener),
  mountPage: (route: EngineRoute, isNew = false) => mountLimsPage(route, isNew),
  navigate: (route: EngineRoute, isNew = false) => {
    getLimsEngine()?.go(route, isNew);
  },
  refresh: () => {
    getLimsEngine()?.render();
  },
  toggleMenuGroup: (group: string) => {
    getLimsEngine()?.toggleGroup(group);
  },
  setIndustry: (industry: string) => {
    getLimsEngine()?.setIndustry(industry);
  },
  getIndustries: (): string[] => getLimsEngine()?.getIndustries() ?? [],
  toast: (message: string) => {
    getLimsEngine()?.toast(message);
  },
  setUiHandlers: (handlers: LimsUiHandlers) => {
    getLimsEngine()?.setUiHandlers(handlers);
  },
  setUsers: (names: string[], currentName?: string, currentId?: string) => {
    getLimsEngine()?.setUsers(names, currentName, currentId);
  },
  getCounts: (): LimsCounts | null => getLimsEngine()?.getCounts() ?? null,
  getNotifications: (): LimsNotification[] => getLimsEngine()?.getNotifications() ?? [],
  openNotification: (item: LimsNotification) => {
    getLimsEngine()?.openNotification(item);
  },
  quickSearch: (query: string): LimsQuickResult[] => getLimsEngine()?.quickSearch(query) ?? [],
  openQuickResult: (item: LimsQuickResult) => {
    getLimsEngine()?.openQuickResult(item);
  },
  exportState: () => getLimsEngine()?.exportState() ?? null,
  importState: (partial: Record<string, unknown>) => {
    getLimsEngine()?.importState(partial);
  },
  removeRecord: (
    collection: 'emGrades' | 'emLocations' | 'emSchedules',
    recordId: string
  ) => {
    getLimsEngine()?.removeRecord(collection, recordId);
  },
};
