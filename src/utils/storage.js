const PREFIX = 'nexa_analytics_';

export const storage = {
  get(key, fallback = null) {
    try {
      const raw = window.localStorage.getItem(`${PREFIX}${key}`);
      if (raw === null) return fallback;
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  },

  set(key, value) {
    try {
      window.localStorage.setItem(`${PREFIX}${key}`, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  },

  remove(key) {
    try {
      window.localStorage.removeItem(`${PREFIX}${key}`);
      return true;
    } catch {
      return false;
    }
  },

  getSession(key, fallback = null) {
    try {
      const raw = window.sessionStorage.getItem(`${PREFIX}${key}`);
      if (raw === null) return fallback;
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  },

  setSession(key, value) {
    try {
      window.sessionStorage.setItem(`${PREFIX}${key}`, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  },

  removeSession(key) {
    try {
      window.sessionStorage.removeItem(`${PREFIX}${key}`);
      return true;
    } catch {
      return false;
    }
  },
};
