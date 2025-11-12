export function resetSession() {
  if (typeof window !== "undefined") {
    sessionStorage.clear();
    localStorage.clear();
  }
}
