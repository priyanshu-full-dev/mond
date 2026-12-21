import axios from "axios";
import { apiClient } from "@/http-config/APIClient";

const BASE_URL = import.meta.env.VITE_API_API_URL_ENDPOINT;

let slotGamesCache = null;

export const getSlotGames = async (refresh = false) => {
  if (!refresh && Array.isArray(slotGamesCache) && slotGamesCache.length > 0) {
    return slotGamesCache;
  }

  try {
    const res = await apiClient({
      url: `${BASE_URL}/slots/games${refresh ? "?refresh=1" : ""}`,
      method: "GET",
      noAuth: true,
      decrypt: true,
    });
    if (Array.isArray(res?.games) && res.games.length > 0) {
      slotGamesCache = res.games;
      return res.games;
    }
    if (Array.isArray(res?.data?.games) && res.data.games.length > 0) {
      slotGamesCache = res.data.games;
      return res.data.games;
    }
  } catch {
    // Fallback to public NexoRNG catalog if backend proxy is unavailable
  }

  const publicRes = await axios.get("https://slots.igambliglobal.us/api/v1/games", {
    timeout: 8000,
  });
  const list = Array.isArray(publicRes.data?.games) ? publicRes.data.games : [];
  if (list.length > 0) {
    slotGamesCache = list;
  }
  return list;
};

export const getSlotBalance = async () => {
  try {
    const res = await apiClient({
      url: `${BASE_URL}/slots/balance`,
      method: "GET",
      decrypt: true,
    });
    return res?.data || null;
  } catch {
    return null;
  }
};

export const launchSlotGame = async ({ gameId, returnUrl = "" } = {}) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL}/slots/launch`,
      method: "POST",
      data: {
        gameId: String(gameId || "").trim(),
        returnUrl:
          returnUrl ||
          (typeof window !== "undefined" ? `${window.location.origin}/slots` : ""),
      },
      encrypt: true,
      decrypt: true,
    });
    return res;
  } catch (err) {
    throw err?.response?.data || err;
  }
};

export const getSlotRounds = async ({
  page = 1,
  limit = 25,
  search = "",
  startDate = "",
  endDate = "",
} = {}) => {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });
  if (search) params.set("search", search);
  if (startDate) params.set("startDate", startDate);
  if (endDate) params.set("endDate", endDate);

  try {
    const res = await apiClient({
      url: `${BASE_URL}/slots/rounds?${params.toString()}`,
      method: "GET",
      decrypt: true,
    });
    return {
      rounds: res?.rounds || res?.data?.rounds || [],
      total: res?.total ?? res?.data?.total ?? 0,
      page: res?.page ?? page,
      totalPages: res?.totalPages ?? 1,
    };
  } catch {
    return { rounds: [], total: 0, page: 1, totalPages: 1 };
  }
};
