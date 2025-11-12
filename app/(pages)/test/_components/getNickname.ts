export function getNickname(): string {
  try {
    const fromSession = sessionStorage.getItem("nickname");
    if (fromSession && fromSession.trim()) return fromSession.trim();
  } catch {}
  try {
    const fromLocal = localStorage.getItem("nickname");
    if (fromLocal && fromLocal.trim()) return fromLocal.trim();
  } catch {}
  return "anonymous";
}
