// frontend/src/pages/Order.jsx
import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { api, orderSeed } from "../lib/api.js";

export default function OrderPage() {
  const { user, token } = useAuth();
  const [seeds, setSeeds] = useState([]);
  const [address, setAddress] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const fetchSeeds = async () => {
      try {
        const data = await api("/seeds");
        setSeeds(data || []);
      } catch (e) {
        console.error(e);
      }
    };
    fetchSeeds();
  }, []);

  const placeOrder = async (seedId) => {
  if (!token) {
    setMsg("Please login first to place an order.");
    return;
  }
  if (!address.trim()) {
    setMsg("Please enter address.");
    return;
  }

  try {
    setLoading(true);

    // 🔍 Debug logs
    console.log("Placing order with:", {
      seedId,
      quantity: Number(quantity),
      address: address.trim(),
      token: token ? "token-present" : "no-token",
    });

    const res = await orderSeed({
      seedId,
      quantity: Number(quantity),
      address: address.trim(),
      token,
    });

    console.log("Order API response:", res);

    setMsg("✅ Order placed successfully!");
    setAddress("");
    setQuantity(1);
  } catch (err) {
    console.error("Order error:", err);
    setMsg(err.message || "Failed to place order");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-semibold mb-6">Order Seeds</h1>

      {!user ? (
        <div className="mb-6 text-yellow-300">
          You are not logged in. Please use the Login link (top right) to continue.
        </div>
      ) : (
        <div className="mb-4 text-green-300">
          Logged in as <b>{user.name}</b> ({user.email})
        </div>
      )}

      {/* Common inputs */}
      <div className="mb-6 space-y-4 max-w-xl">
        <label className="block">
          <span className="block mb-1">Address</span>
          <textarea
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full bg-slate-800 border border-slate-600 rounded p-2"
            rows={3}
          />
        </label>

        <label className="block">
          <span className="block mb-1">Quantity</span>
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="w-full bg-slate-800 border border-slate-600 rounded p-2"
          />
        </label>
      </div>

      {/* Seed cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {seeds.map((s) => (
          <div
            key={s._id}
            className="p-4 border border-slate-700 rounded bg-slate-900 shadow"
          >
            <h3 className="text-xl font-semibold">{s.name}</h3>
            <p className="text-sm">₹{s.price} | Available: {s.quantity}</p>
            <button
              onClick={() => placeOrder(s._id)}
              disabled={loading}
              className="mt-3 px-4 py-2 rounded bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? "Placing..." : "Order"}
            </button>
          </div>
        ))}
      </div>

      {msg && <div className="mt-6 text-sm">{msg}</div>}
    </div>
  );
}
