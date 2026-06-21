const isLocalhost = ["localhost", "127.0.0.1"].includes(window.location.hostname);

export const API_BASE_URL = isLocalhost
  ? `${window.location.protocol}//${window.location.hostname}/smartnoted/backend/api`
  : "/backend/api";
