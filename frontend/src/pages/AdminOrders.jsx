import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { getOrders, deliverOrder } from "../lib/api.js";

export default function AdminOrders() {
  const { token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);
  const [err, setErr] = useState("");

  const load = async () => {
    setErr("");
    setLoading(true);
    try {
      const data = await getOrders(token);
      setOrders(data || []);
    } catch (e) {
      setErr(e.message || "Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const onDeliver = async (id) => {
    if (!confirm("Mark this order as Delivered?")) return;
    setBusyId(id);
    setErr("");
    try {
      await deliverOrder(id, token);
      await load(); // refresh list (stock will be reduced on backend)
    } catch (e) {
      setErr(e.message || "Failed to deliver");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-semibold mb-6">Orders (Admin)</h1>
      {err && <div className="mb-4 text-red-300">{err}</div>}
      {loading ? (
        <div>Loading…</div>
      ) : orders.length === 0 ? (
        <div>No orders yet.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="text-left">
              <tr className="border-b border-slate-700">
                <th className="py-2 pr-4">Placed</th>
                <th className="py-2 pr-4">Seed</th>
                <th className="py-2 pr-4">Qty</th>
                <th className="py-2 pr-4">Customer</th>
                <th className="py-2 pr-4">Address</th>
                <th className="py-2 pr-4">Status</th>
                <th className="py-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o._id} className="border-b border-slate-800">
                  <td className="py-2 pr-4">
                    {new Date(o.createdAt).toLocaleString()}
                  </td>
                  <td className="py-2 pr-4">
                    {o.seed?.name} <span className="opacity-60">(₹{o.seed?.price})</span>
                  </td>
                  <td className="py-2 pr-4">{o.quantity}</td>
                  <td className="py-2 pr-4">
                    {o.user?.name} <span className="opacity-60">({o.user?.email})</span>
                  </td>
                  <td className="py-2 pr-4 max-w-xs truncate" title={o.address}>{o.address}</td>
                  <td className="py-2 pr-4">
                    {o.status === "Delivered" ? (
                      <span className="px-2 py-1 rounded bg-green-700/40 text-green-300">Delivered</span>
                    ) : (
                      <span className="px-2 py-1 rounded bg-yellow-700/40 text-yellow-200">Not Delivered</span>
                    )}
                  </td>
                  <td className="py-2">
                    {o.status === "Delivered" ? (
                      <button className="px-3 py-1 rounded opacity-60 cursor-not-allowed">Done</button>
                    ) : (
                      <button
                        onClick={() => onDeliver(o._id)}
                        disabled={busyId === o._id}
                        className="px-3 py-1 rounded bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
                      >
                        {busyId === o._id ? "Working…" : "Mark Delivered"}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
