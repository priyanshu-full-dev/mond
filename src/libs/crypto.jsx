import CryptoJS from "crypto-js";

export const deobfuscateEnv = (str) => {
  if (!str) return "";
  try {
    return atob(str.split("").reverse().join(""));
  } catch (e) {
    return "";
  }
}

export const getEnv = (key) => {
  // In development mode, check import.meta.env first
  if (import.meta.env.DEV && import.meta.env[key]) {
    return import.meta.env[key];
  }

  try {
    // eslint-disable-next-line no-undef
    const val = deobfuscateEnv(__OBFUSCATED_ENV__[key]);
    // If obfuscated value is missing but we are in dev, fallback again (redundant but safe)
    if (!val && import.meta.env.DEV) {
      return import.meta.env[key];
    }
    return val || "";
  } catch (e) {
    if (import.meta.env.DEV) {
      return import.meta.env[key];
    }
    return "";
  }
}

const PAYLOAD_SECRET_KEY = getEnv("VITE_ENCRYPT_KEY");

export const encryptPayload = (data) => {
  // 1. Hash the secret to get a 32-byte key
  const key = CryptoJS.SHA256(PAYLOAD_SECRET_KEY);

  // 2. Generate random 16-byte IV
  const iv = CryptoJS.lib.WordArray.random(16);

  // 3. Encrypt
  const encrypted = CryptoJS.AES.encrypt(
    JSON.stringify(data),
    key,
    {
      iv: iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7
    }
  );

  // 4. Return IV:Ciphertext (Hex format)
  return iv.toString(CryptoJS.enc.Hex) + ':' + encrypted.ciphertext.toString(CryptoJS.enc.Hex);
};
export const decryptPayload = (ciphertext) => {
  try {
    const parts = ciphertext.split(':');
    if (parts.length !== 2) return null;
    const iv = CryptoJS.enc.Hex.parse(parts[0]);
    const encryptedHex = CryptoJS.enc.Hex.parse(parts[1]);
    const key = CryptoJS.SHA256(PAYLOAD_SECRET_KEY);
    const decrypted = CryptoJS.AES.decrypt(
      { ciphertext: encryptedHex },
      key,
      {
        iv: iv,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7
      }
    );
    return JSON.parse(decrypted.toString(CryptoJS.enc.Utf8));
  } catch (e) {
    return null;
  }
};