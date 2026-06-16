export const getStoredJson = <T>(key: string, fallback: T): T => {
  if (typeof window === 'undefined') {
    return fallback;
  }

  try {
    return JSON.parse(localStorage.getItem(key) || '') as T;
  } catch {
    return fallback;
  }
};

export const setStoredJson = (key: string, value: unknown) => {
  localStorage.setItem(key, JSON.stringify(value));
};
