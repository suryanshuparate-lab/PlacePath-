export const Storage = {
  read: (key, fallback = []) => {
    try { return JSON.parse(localStorage.getItem(`placepath_${key}`)) ?? fallback } catch { return fallback }
  },
  save: (key, value) => localStorage.setItem(`placepath_${key}`, JSON.stringify(value)),
  update: (key, id, patch) => {
    const rows = Storage.read(key, []);
    const next = rows.map(row => String(row.id) === String(id) ? { ...row, ...patch } : row);
    Storage.save(key, next); return next;
  },
  delete: (key, id) => {
    const next = Storage.read(key, []).filter(row => String(row.id) !== String(id));
    Storage.save(key, next); return next;
  },
  reset: () => Object.keys(localStorage).filter(k => k.startsWith('placepath_')).forEach(k => localStorage.removeItem(k))
};

export const uid = () => `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
