import type { EngineRoute, LimsEngineApi, LimsSnapshot } from '../types/lims';

export function initLimsEngine(): LimsEngineApi | null;
export function getLimsEngine(): LimsEngineApi | null;
export function subscribeLims(listener: (snapshot: LimsSnapshot) => void): () => void;
export function mountLimsPage(route: EngineRoute, isNew?: boolean): void;
