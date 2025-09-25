// frontend/src/lib/api.js
import axios from "axios";
export const API_BASE = "http://localhost:5000/api";

export async function api(path, options = {}) {
  const headers = options.headers || {};
  if (options.token) {
    headers["Authorization"] = `Bearer ${options.token}`;
  }

  // ✅ Auto-handle JSON
  let body;
  if (options.body) {
    headers["Content-Type"] = "application/json";
    body = JSON.stringify(options.body);
  }

  const res = await fetch(`${API_BASE}${path}`, {
    method: options.method || "GET",
    headers,
    body,
  });

  if (!res.ok) {
    let msg = "API error";
    try {
      const errData = await res.json();
      msg = errData.message || msg;
    } catch (_) {}
    throw new Error(msg);
  }

  return res.json();
}

// convenience
export async function orderSeed({ seedId, quantity, address, token }) {
  console.log("➡️ Sending orderSeed body:", { seedId, quantity, address });
  return api("/orders", {
    method: "POST",
    token,
    body: { seedId, quantity, address },
  });
}


const API = axios.create({ baseURL: "http://localhost:5000/api" });

export const register = async (userData) => {
  const res = await API.post("/auth/register", userData);
  return res.data;
};


// --- admin orders helpers ---
export function getOrders(token) {
  return api("/orders", { token });
}

export function deliverOrder(id, token) {
  return api(`/orders/${id}/deliver`, { method: "PUT", token });
}
