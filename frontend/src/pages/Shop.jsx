import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function Shop() {
  const [seeds, setSeeds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState([]); // [{seed, qty}]
  const [address, setAddress] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${API}/api/seeds`);
        const data = await res.json();
        setSeeds(Array.isArray(data) ? data : []);
      } catch (e) {
        console.error(e);
        alert("Failed to load seeds");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const addToCart = (seed) => {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.seed._id === seed._id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], qty: copy[idx].qty + 1 };
        return copy;
      }
      return [...prev, { seed, qty: 1 }];
    });
  };

  const changeQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((i) => (i.seed._id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const removeFromCart = (id) => setCart((prev) => prev.filter((i) => i.seed._id !== id));

  const placeOrder = async () => {
    if (!address.trim()) {
      alert("Please enter delivery address");
      return;
    }
    if (cart.length === 0) {
      alert("Your cart is empty");
      return;
    }
    try {
      for (const item of cart) {
        const res = await fetch(`${API}/api/orders`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            seedId: item.seed._id,
            quantity: item.qty,
            address,
          }),
        });
        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          throw new Error(err.message || "Failed to create order");
        }
      }
      alert("Order placed! (admin can deliver it from /orders)");
      setCart([]);
      setAddress("");
    } catch (e) {
      console.error(e);
      alert(e.message);
    }
  };

  return (
    <div className="min-h-screen text-white bg-slate-800">
      <div className="max-w-5xl mx-auto p-6">
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold">🌱 Seed & Sip — Shop</h1>
          <nav className="space-x-4">
            <Link to="/dashboard" className="hover:underline">Dashboard</Link>
            <Link to="/seeds" className="hover:underline">Seeds</Link>
            <Link to="/orders" className="hover:underline">Orders</Link>
          </nav>
        </header>

        {loading ? (
          <p>Loading seeds...</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {/* SEED LIST */}
            <div className="bg-slate-900 rounded-xl p-4 border border-slate-700">
              <h2 className="text-xl mb-3">Available Seeds</h2>
              {seeds.length === 0 ? (
                <p>No seeds found.</p>
              ) : (
                <ul className="space-y-3">
                  {seeds.map((s) => (
                    <li
                      key={s._id}
                      className="flex items-center justify-between bg-slate-800 rounded-lg p-3 border border-slate-700"
                    >
                      <div>
                        <div className="font-medium">{s.name}</div>
                        <div className="text-sm opacity-80">
                          Price: ₹{s.price} · In stock: {s.quantity}
                        </div>
                      </div>
                      <button
                        onClick={() => addToCart(s)}
                        className="px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-500"
                      >
                        Add
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* CART */}
            <div className="bg-slate-900 rounded-xl p-4 border border-slate-700">
              <h2 className="text-xl mb-3">Cart</h2>
              {cart.length === 0 ? (
                <p>Cart is empty</p>
              ) : (
                <ul className="space-y-3 mb-4">
                  {cart.map((i) => (
                    <li
                      key={i.seed._id}
                      className="flex items-center justify-between bg-slate-800 rounded-lg p-3 border border-slate-700"
                    >
                      <div>
                        <div className="font-medium">{i.seed.name}</div>
                        <div className="text-sm opacity-80">₹{i.seed.price}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => changeQty(i.seed._id, -1)}
                          className="px-3 py-1 rounded bg-slate-700"
                        >
                          −
                        </button>
                        <span className="w-8 text-center">{i.qty}</span>
                        <button
                          onClick={() => changeQty(i.seed._id, +1)}
                          className="px-3 py-1 rounded bg-slate-700"
                        >
                          +
                        </button>
                        <button
                          onClick={() => removeFromCart(i.seed._id)}
                          className="px-3 py-1 rounded bg-red-600 hover:bg-red-500"
                        >
                          Remove
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mb-3">
                <label className="block text-sm mb-1">Delivery Address</label>
                <textarea
                  className="w-full p-2 rounded bg-slate-800 border border-slate-700"
                  rows="3"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House no, street, city, pin..."
                />
              </div>

              <button
                onClick={placeOrder}
                className="w-full py-2 rounded-lg bg-green-600 hover:bg-green-500 disabled:opacity-50"
                disabled={cart.length === 0}
              >
                Place Order
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
