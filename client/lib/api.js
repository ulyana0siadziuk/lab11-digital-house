// Базовый URL API: в браузере ходим через rewrite Next, на сервере — напрямую к Express
export function apiUrl(path) {
  if (typeof window === "undefined") {
    return `http://127.0.0.1:5318${path}`;
  }
  return path;
}
