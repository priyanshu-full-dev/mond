import { apiClient } from "@/http-config/APIClient";

const BASE_URL = import.meta.env.VITE_API_API_URL_ENDPOINT;

export const getVimaanState = async () => {
  const res = await apiClient({
    url: `${BASE_URL}/vimaan/state`,
    method: "GET",
    encrypt: true,
    decrypt: true,
  });
  return res;
};

export const placeVimaanBet = async ({ slot = 1, amount, autoCashout = null }) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL}/vimaan/bet`,
      method: "POST",
      data: { slot, amount, autoCashout },
      encrypt: true,
      decrypt: true,
    });
    return res;
  } catch (err) {
    throw err?.response?.data || err;
  }
};

export const cancelVimaanBet = async ({ slot = 1, betId = null }) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL}/vimaan/cancel`,
      method: "POST",
      data: { slot, ...(betId ? { betId } : {}) },
      encrypt: true,
      decrypt: true,
    });
    return res;
  } catch (err) {
    throw err?.response?.data || err;
  }
};

export const cashOutVimaan = async ({ slot = 1, betId = null }) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL}/vimaan/cashout`,
      method: "POST",
      data: { slot, ...(betId ? { betId } : {}) },
      encrypt: true,
      decrypt: true,
    });
    return res;
  } catch (err) {
    throw err?.response?.data || err;
  }
};

export const getMyVimaanBets = async () => {
  try {
    const res = await apiClient({
      url: `${BASE_URL}/vimaan/my-bets`,
      method: "GET",
      encrypt: true,
      decrypt: true,
    });
    return res;
  } catch (err) {
    throw err?.response?.data || err;
  }
};
