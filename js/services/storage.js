const STORAGE_KEY = 'todolist_tasks';

function checkAvailable() {
  try {
    const t = '__storage_test__';
    localStorage.setItem(t, t);
    localStorage.removeItem(t);
    return true;
  } catch {
    return false;
  }
}

export const StorageService = {
  available: checkAvailable(),

  loadTasks() {
    if (!this.available) return [];
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      return JSON.parse(raw);
    } catch (e) {
      console.warn('[StorageService] Failed to parse stored tasks:', e);
      return [];
    }
  },

  saveTasks(tasks) {
    if (!this.available) return false;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
      return true;
    } catch (e) {
      if (e.name === 'QuotaExceededError') {
        console.warn('[StorageService] Quota exceeded:', e);
        return false;
      }
      throw e;
    }
  },
};
