import { apiClient } from "@/http-config/APIClient";

const BASE_URL = import.meta.env.VITE_API_API_URL_ENDPOINT;

export const launchVimaanGame = async ({ gameId = "" } = {}) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL}/vimaan/launch`,
      method: "POST",
      data: gameId ? { gameId: String(gameId).trim() } : {},
      encrypt: true,
      decrypt: true,
    });
    return res;
  } catch (err) {
    throw err?.response?.data || err;
  }
};
