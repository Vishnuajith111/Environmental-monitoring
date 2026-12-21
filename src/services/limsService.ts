import type { EngineRoute, LimsCounts, LimsSnapshot } from '../types/lims';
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
  getCounts: (): LimsCounts | null => getLimsEngine()?.getCounts() ?? null,
  exportState: () => getLimsEngine()?.exportState() ?? null,
  importState: (partial: Record<string, unknown>) => {
    getLimsEngine()?.importState(partial);
  },
};
