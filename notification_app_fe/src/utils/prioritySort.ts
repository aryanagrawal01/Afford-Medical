import { Notification } from '../api/notifications';
import { Log } from '../middleware/logger';

const WEIGHTS = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

export const prioritySort = (notifications: Notification[], limit: number = 10): Notification[] => {
  Log("frontend", "debug", "utils", "Sorting notifications by priority and recency");

  const sorted = [...notifications].sort((a, b) => {
    const weightA = WEIGHTS[a.Type] || 0;
    const weightB = WEIGHTS[b.Type] || 0;

    // 1. Higher weight comes first
    if (weightA !== weightB) {
      return weightB - weightA;
    }

    // 2. If same weight, newer timestamp comes first
    const timeA = new Date(a.Timestamp).getTime();
    const timeB = new Date(b.Timestamp).getTime();
    return timeB - timeA;
  });

  const result = sorted.slice(0, limit);
  Log("frontend", "debug", "utils", `Returning top ${result.length} prioritized notifications`);
  
  return result;
};
