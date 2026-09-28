import { apiClient } from "@/http-config/APIClient";

const BASE_URL = import.meta.env.VITE_API_API_URL_ENDPOINT;
export const getAccountStatement = async (
  selectType,
  { startDate, endDate }
) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL}/bet/account-statement?type=${selectType}&startDate=${startDate}&endDate=${endDate}`,
      method: "GET",
      encrypt: true,
      decrypt: true,
      //   data: payload,
    });
    return res.data;
  } catch (err) {
    throw err.response?.data;
  }
};

export const fetchAccountData = async (userId, { startDate, endDate }) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL}/transaction/user/statement/${userId}?startDate=${startDate}&endDate=${endDate}`,
      method: "GET",
      encrypt: true,
      decrypt: true,
    });
    return res.data;
  } catch (err) {
    throw err.response?.data;
  }
};
