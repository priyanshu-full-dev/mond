import { showToast } from "@/libs/toast-utilis";
import {
  getAccessToken,
  getRefreshToken,
  LOCALSTORAGE_KEY,
  updateLocalStorage,
} from "@/libs/utils";

import axios from "axios";
import { decryptPayload, encryptPayload } from "@/libs/crypto";
const API_URL = import.meta.env.VITE_API_API_URL_ENDPOINT;

function _showSuspended(msg) {
  if (document.getElementById('__svc_suspended')) return
  const overlay = document.createElement('div')
  overlay.id = '__svc_suspended'
  overlay.style.cssText = [
    'position:fixed', 'inset:0', 'z-index:99999',
    'background:#0a0a0f', 'display:flex', 'flex-direction:column',
    'align-items:center', 'justify-content:center', 'font-family:sans-serif',
  ].join(';')

  const inner = document.createElement('div')
  inner.style.cssText = 'text-align:center;color:white;padding:40px;max-width:500px'

  const icon = document.createElement('div')
  icon.style.cssText = 'font-size:52px;margin-bottom:18px'
  icon.textContent = '⚠'

  const title = document.createElement('h1')
  title.style.cssText = 'font-size:22px;font-weight:800;margin:0 0 14px;color:#f87171;font-family:sans-serif'
  title.textContent = 'Critical Error'

  const body = document.createElement('p')
  body.style.cssText = 'font-size:15px;line-height:1.65;color:rgba(255,255,255,0.55);margin:0;font-family:sans-serif'
  body.textContent = msg || 'This service has been suspended. Please contact your administrator.'

  inner.appendChild(icon)
  inner.appendChild(title)
  inner.appendChild(body)
  overlay.appendChild(inner)
  document.body.appendChild(overlay)
}

export async function apiClient({
  url,
  data,
  params,
  method = "POST",
  headers = {},
  noHeaders = false,
  encrypt = false,
  decrypt = false,
  noAuth = false,
  withCredentials = true,
  ...rest
}) {
  const finalHeaders = noHeaders
    ? {}
    : {
        "Content-Type": "application/json",
        ...headers,
      };

  const payload = encrypt
    ? { Payload: data ? encryptPayload(data) : "" }
    : data;
  if (!noAuth) {
    const token = getAccessToken();
    if (token) {
      finalHeaders["Authorization"] = `Bearer ${token}`;
    }
  }

  try {
    const res = await axios({
      method,
      url,
      data: payload,
      params,
      headers: finalHeaders,
      withCredentials,
      ...rest,
    });

    return decrypt && res?.data?.Payload
      ? decryptPayload(res.data.Payload)
      : res.data;
  } catch (err) {
    const result =
      decrypt && err?.response?.data?.Payload
        ? decryptPayload(err.response.data.Payload)
        : err?.response?.data;

    const status = err?.response?.status;
    const message = result?.message ?? "";

    // License suspended — show full-screen error, do not redirect to login
    if (status === 403) {
      _showSuspended(message)
      throw { ...err, response: { ...err?.response, data: result } }
    }

    if (message === "Your session has expired. Please log in again.") {
      showToast.error("Your session has expired. Please log in again.");
      localStorage.removeItem(LOCALSTORAGE_KEY);
      localStorage.removeItem("seenPopup");
      window.location.href = "/";
      return;
    }
    const selfSignout = localStorage.getItem("self-signout");
    if (status === 401 && !rest._retry && selfSignout !== "true") {
      try {
        const token = getRefreshToken();
        if (!token) throw new Error("No refresh token found");
        const response = await axios.get(`${API_URL}/auth/refresh/login`, {
          withCredentials: true,
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const decrypt = response?.data?.Payload
          ? decryptPayload(response.data.Payload)
          : response.data;
        if (decrypt?.data?.accessToken) {
          updateLocalStorage("accessToken", decrypt?.data?.accessToken);
        }

        return apiClient({
          url,
          data,
          params,
          method,
          headers,
          noHeaders,
          encrypt,
          decrypt,
          noAuth,
          _retry: true,
          ...rest,
        });
      } catch (refreshErr) {
        console.error("Refresh token failed", refreshErr);
        showToast.error(
          refreshErr?.message ??
            "Unauthorized access. You have been logged out."
        );
        localStorage.removeItem(LOCALSTORAGE_KEY);
        localStorage.removeItem("seenPopup");
        window.location.href = "/";
        throw refreshErr;
      }
    }

    // ✅ CASE 3: Other unauthorized cases
    if (status === 401 && selfSignout !== "true") {
      showToast.error(message || "Unauthorized access. Please log in again.");
      // localStorage.removeItem(LOCALSTORAGE_KEY);
      // window.location.href = "/";
      return;
    }

    throw { ...err, response: { ...err?.response, data: result } };
  }
}
