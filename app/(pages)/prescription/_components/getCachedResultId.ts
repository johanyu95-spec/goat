export const getCachedResultId = (code: string): number | null => {
  try {
    const v = sessionStorage.getItem(`mx:resultIdByCode:${code}`);
    if (!v) return null;
    const n = Number.parseInt(v, 10);
    return Number.isFinite(n) ? n : null;
  } catch {
    return null;
  }
};

export const setCachedResultId = (code: string, id: number) => {
  try {
    sessionStorage.setItem(`mx:resultIdByCode:${code}`, String(id));
  } catch {}
};
