// Practice progress is local to this tab; it is not an assessment record.
import type { UserProgress } from './sequencingService';
const records = new Map<string, UserProgress>();
export const localDemoProgress = {
  clear() { records.clear(); },
  list(userId: string) { return [...records.values()].filter(p => p.userId === userId).map(p => structuredClone(p)); },
  get(id: string, userId: string) {
    const record = records.get(id);
    if (!record || record.userId !== userId) throw new Error('Practice progress unavailable');
    return structuredClone(record);
  },
  save(record: UserProgress) { records.set(record.id, structuredClone(record)); },
};
