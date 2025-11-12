export function readAnswersFromSession(key: string): any | null {
  try {
    const raw = sessionStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.state?.answers ?? parsed?.answers ?? null;
  } catch {
    return null;
  }
}
