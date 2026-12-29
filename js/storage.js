export function getStorage(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : raw;
  } catch (err) {
    console.error("getStorage error:", err);
    return fallback;
  }
}

export function setStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (err) {
    console.error("setStorage error:", err);
  }
}

export function removeStorage(key) {
  try {
    localStorage.removeItem(key);
  } catch (err) {
    console.error("removeStorage error:", err);
  }
}

export function readJSON(key, fallback) {
  const raw = getStorage(key, null);
  if (!raw) return fallback;

  try {
    return JSON.parse(raw);
  } catch (err) {
    console.error("readJSON error:", err);
    return fallback;
  }
}

export function writeJSON(key, value) {
  setStorage(key, JSON.stringify(value));
}
