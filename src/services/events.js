import { apiClient } from "@/http-config/APIClient";

const BASE_URL = import.meta.env.VITE_API_API_URL_ENDPOINT;
export const addGame = async (payload) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL}/games/create`,
      method: "POST",
      data: payload,
      encrypt: true,
      decrypt: true,
    });
    return res.data;
  } catch (err) {
    throw err.response?.data
  }
};

export const getGames = async (cid) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL}/games/${cid}`,
      method: "GET",
      encrypt: true,
      decrypt: true,
    });
    return res.data;
  } catch (err) {
    throw err.response?.data
  }
};



export const getGamesByGameId = async (gid, type) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL}/games/${gid}/${type}`,
      method: "GET",
      encrypt: true,
      decrypt: true,
    });
    return res.data;
  } catch (err) {
    throw err.response?.data
  }
};
