import axios, { type AxiosResponse, type CreateAxiosDefaults } from "axios";

export const TOKEN_KEY = "welvors_access_token";
export const USER_KEY = "welvors_user";

export const AUTH_EVENT = "welvors-auth-change";

export const notifyAuthChange = () => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(AUTH_EVENT));
  }
};

export const getToken = (): string | null => {
  if (typeof window === "undefined") return null;

  return sessionStorage.getItem(TOKEN_KEY);
};

export function clearSession() {
  if (typeof window === "undefined") return;

  sessionStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(USER_KEY);

  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);

  notifyAuthChange();
}

function checkSession(response: AxiosResponse) {
  const message = response.data?.message;
  const loggedOut = typeof message === "string" &&
    /^your account has been logged out\b/i.test(message.trim());

  if (response.status !== 401 && !loggedOut) return;

  // A delayed response from an old login must not clear a newer session.
  const token = getToken();
  if (token && response.config.headers.get("Authorization") === "Bearer " + token) {
    clearSession();
  }
}

export function createSessionApi(config?: CreateAxiosDefaults) {
  const client = axios.create(config);
  client.interceptors.response.use(
    (response) => {
      checkSession(response);
      return response;
    },
    (error) => {
      if (axios.isAxiosError(error) && error.response) {
        checkSession(error.response);
      }
      return Promise.reject(error);
    }
  );
  return client;
}
