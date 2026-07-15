/**
 * Rewrite OS – Streak Utility
 * Streak is earned by actually USING a tool, not just visiting the app.
 * All keys are user-specific when a userId is provided.
 */

function getKey(userId) {
  return userId ? `rewrite_streak_${userId}` : 'rewrite_streak';
}

export function recordActivity(userId) {
  const key = getKey(userId);
  const today = new Date().toDateString();
  const saved = localStorage.getItem(key);
  let data = saved ? JSON.parse(saved) : { count: 0, lastDate: null, bestStreak: 0 };

  // Already earned today — don't double-count
  if (data.lastDate === today) return data;

  const yesterday = new Date(Date.now() - 86400000).toDateString();
  const newCount = data.lastDate === yesterday ? data.count + 1 : 1;
  const newBest = Math.max(newCount, data.bestStreak || 0);

  const updated = { count: newCount, lastDate: today, bestStreak: newBest };
  localStorage.setItem(key, JSON.stringify(updated));
  return updated;
}

export function getStreak(userId) {
  const key = getKey(userId);
  const saved = localStorage.getItem(key);
  if (!saved) return { count: 0, bestStreak: 0, earnedToday: false };

  const data = JSON.parse(saved);
  const today = new Date().toDateString();
  const yesterday = new Date(Date.now() - 86400000).toDateString();

  // Streak breaks if there's a gap of more than 1 day
  const isActive = data.lastDate === today || data.lastDate === yesterday;

  return {
    count: isActive ? data.count : 0,
    bestStreak: data.bestStreak || 0,
    earnedToday: data.lastDate === today,
  };
}
