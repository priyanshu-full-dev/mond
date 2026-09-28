import { apiClient } from "@/http-config/APIClient";
import { decryptPayload } from "@/libs/crypto";

const BASE_URL_SECOND = import.meta.env.VITE_API_API_URL_ENDPOINT;

export const login = async (payload) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/auth/login`,
      method: "POST",
      data: payload,
      _retry: true,
      encrypt: true,
      decrypt: true,
    });
    return res.data;
  } catch (err) {
    throw err.response?.data
  }
};
export const create = async (payload) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/users/register`,
      method: "POST",
      data: payload,
      _retry: true,
      encrypt: true,
      decrypt: true,
    });
    return res.data;
  } catch (err) {
    throw err.response?.data
  }
};
export const demoLogin = async () => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/auth/demo-login`,
      method: "POST",
      encrypt: true,
      decrypt: true,
    });
    return res.data;
  } catch (err) {
    throw err.response?.data
  }
};

export async function forgotPasswordRequest(payload, userId) {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/users/forgot-password/${userId}`,
      method: "POST",
      data: payload,
      _retry: true,
      encrypt: true,
      decrypt: true,
    });
    return res.data;
  } catch (err) {
    throw err.response?.data
  }
}
export async function changePassword(payload) {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/users/change-password`,
      method: "POST",
      data: payload,
      _retry: true,
      encrypt: true,
      decrypt: true,
    });
    return res.data;
  } catch (err) {
    throw err.response?.data
  }
}

export async function accessRulesRequest(userId) {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/users/access-rules/${userId}`,
      method: "GET",
      _retry: true,
      encrypt: true,
      decrypt: true,
    });
    return res.data;
  } catch (err) {
    throw err.response?.data
  }
}
export async function fetchDomainConfig() {
  try {
    const res = await fetch(
      `${import.meta.env.VITE_API_API_URL_ENDPOINT}/domain/domain-config`,
      {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        cache: "no-store",
      }
    );
    if (!res.ok) return null;
    const data = await res.json();
    const record =
      (data?.Payload ? decryptPayload(data.Payload) : data) ?? null;
    return record?.data;
  } catch {
    return null;
  }
}

export async function getUserLogs(params) {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/userLog`,
      method: "GET",
      _retry: true,
      params,
      encrypt: true,
      decrypt: true,
    });
    return res.data;
  } catch (err) {
    throw err.response?.data
  }
}

export const logoutRequest = async () => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/auth/logout`,
      method: "GET",
      encrypt: true,
      decrypt: true,
    });
    return res.data;
  } catch (err) {
    throw err.response?.data
  }
};

export const getUserDetails = async () => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/users`,
      method: "GET",
      encrypt: true,
      decrypt: true,
    });
    return res.data;
  } catch (err) {
    throw err.response?.data
  }
};
export const getUserByUsername = async (username) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/users/find-by-username/${username}`,
      method: "GET",
      encrypt: true,
      decrypt: true,
    });
    return res.data;
  } catch (err) {
    throw err.response?.data
  }
};
export const getAllBets = async (payload) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/bet/all`,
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

export const getLatestEventList = async (payload = {}) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/front/get_latest_events`,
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

export const getTabList = async (payload = {}) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/front/tablist`,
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

export const getAllList = async (payload = {}) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/front/casino/alllist`,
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

export const getTreeList = async (payload = {}) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/front/treedata`,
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

export const getRulesList = async (payload = {}) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/front/rules`,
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

export const globalSearch = async (text) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/front/searchgame`,
      method: "POST",
      data: { name: text },
      encrypt: true,
      decrypt: true,
    });
    return res.data;
  } catch (err) {
    throw err.response?.data
  }
};

export const lastCasinoResultRequest = async (payload) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/front/accstatepopup`,
      method: "POST",
      data: payload,
      encrypt: true,
      decrypt: true,
    });
    console.log(res);
    
    return res.data;
  } catch (err) {
    throw err.response?.data
  }
};

export const getGameWiseCasinoResults = async (payload) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/front/casinoresults`,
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

export const getPaymentGateway = async () => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/payment-method/get-by-partner`,
      method: "GET",
      encrypt: true,
      decrypt: true,
    });
    return res.data;
  } catch (err) {
    throw err.response?.data
  }
};

export const getPaymentGatewayDetails = async (id) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/payment-method/${id}`,
      method: "GET",
      encrypt: true,
      decrypt: true,
    });
    return res.data;
  } catch (err) {
    throw err.response?.data
  }
};

export const submitManualPayment = async (payload) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/transaction/user/bank-deposit`,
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

export const getWithdrawStatement = async (params) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/transaction/withdraw/statement`,
      method: "GET",
      params,
      encrypt: true,
      decrypt: true,
    });
    return res.data;
  } catch (err) {
    throw err.response?.data
  }
};

export const getDepositStatement = async (params) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/transaction/deposit/statement`,
      method: "GET",
      params,
      encrypt: true,
      decrypt: true,
    });
    return res.data;
  } catch (err) {
    throw err.response?.data
  }
};

export const addWithdrawAccount = async (payload) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/payment-method/create`,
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

export const createWithdrawRequest = async (payload) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/transaction/user/bank-withdraw`,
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

export const getAddedAccount = async () => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/payment-method`,
      method: "GET",
      encrypt: true,
      decrypt: true,
    });
    return res.data;
  } catch (err) {
    throw err.response?.data
  }
};
export const getBanner = async (type = "welcomeBanner") => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/banner/${type}`,
      method: "GET",
      encrypt: true,
      decrypt: true,
    });
    return res.data;
  } catch (err) {
    throw err.response?.data
  }
};
