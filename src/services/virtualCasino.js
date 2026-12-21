import axios from "axios";
import { apiClient } from "@/http-config/APIClient";

const BASE_URL = import.meta.env.VITE_API_API_URL_ENDPOINT;

const virtualCasinoCache = new Map();

export const getVirtualCasinoGames = async (categories = []) => {
  const cacheKey = categories.slice().sort().join(",") || "all";
  if (virtualCasinoCache.has(cacheKey)) {
    return virtualCasinoCache.get(cacheKey);
  }

  const query = categories.length > 0 ? `?category=${encodeURIComponent(categories.join(","))}` : "";
  try {
    const res = await apiClient({
      url: `${BASE_URL}/virtual-casino/games${query}`,
      method: "GET",
      noAuth: true,
      decrypt: true,
    });
    const list = res?.games || res?.data?.games;
    if (Array.isArray(list) && list.length > 0) {
      const result = {
        games: list,
        baseUrl: res?.baseUrl || "https://launch.nexorng.cc",
      };
      virtualCasinoCache.set(cacheKey, result);
      return result;
    }
  } catch {
    // Fallback to direct partner games endpoint
  }

  const publicRes = await axios.get("https://launch.nexorng.cc/api/partner/games", {
    timeout: 8000,
  });
  let games = Array.isArray(publicRes.data?.games) ? publicRes.data.games : [];
  if (categories.length > 0) {
    const allowed = new Set(categories.map((c) => c.toLowerCase()));
    games = games.filter((g) => allowed.has(String(g?.category || "").toLowerCase()));
  }
  const result = {
    games,
    baseUrl: "https://launch.nexorng.cc",
  };
  if (games.length > 0) {
    virtualCasinoCache.set(cacheKey, result);
  }
  return result;
};

export const launchVirtualCasinoGame = async ({ gameId, returnUrl = "" } = {}) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL}/virtual-casino/launch`,
      method: "POST",
      data: {
        gameId: String(gameId || "").trim(),
        returnUrl:
          returnUrl ||
          (typeof window !== "undefined" ? `${window.location.origin}/aviator-list` : ""),
      },
      encrypt: true,
      decrypt: true,
    });
    return res;
  } catch (err) {
    throw err?.response?.data || err;
  }
};
