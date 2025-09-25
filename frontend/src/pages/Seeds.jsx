import React, { useEffect, useState } from "react";
import { api } from "../lib/api.js";
import { useAuth } from "../context/AuthContext.jsx";
import SeedForm from "../components/SeedForm.jsx";

export default function Seeds() {
  const { token, user } = useAuth();
  const [list, setList] = useState([]);
  const [q, setQ] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [onlyLow, setOnlyLow] = useState(false);
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  const load = async () => {
    try {
      const query = new URLSearchParams();
      if (q) query.set("q", q);
      if (onlyLow) query.set("lowstock", "true");
      const data = await api(`/seeds?${query.toString()}`);
      setList(data);
    } catch (e) {
      setErr(e.message);
    }
  };

  useEffect(() => {
    load();
  }, [q, onlyLow]);

  const del = async (id) => {
    if (!confirm("Delete this seed?")) return;
    await api(`/seeds/${id}`, { method: "DELETE", token });
    load();
  };

  const adjust = async (id, delta) => {
    await api(`/seeds/${id}/adjust`, {
      method: "PATCH",
      body: { delta },
      token,
    });
    load();
  };

  const placeOrder = async (seed) => {
    if (!token) {
      setMsg("⚠️ Please login to place an order.");
      return;
    }

    const quantity = parseInt(prompt(`Enter quantity for ${seed.name}:`, "1"));
    if (!quantity || quantity < 1) return;

    const address = prompt("Enter delivery address:");
    if (!address || !address.trim()) return;

    try {
      const data = await api("/orders", {
        method: "POST",
        token,
        body: {
          seedId: seed._id,
          quantity,
          address,
        },
      });
      setMsg(`✅ Order placed for ${seed.name}!`);
    } catch (e) {
      setMsg("❌ Failed: " + e.message);
    }
  };

  return (
    <div>
      <div className="row" style={{ justifyContent: "space-between" }}>
        <div className="row">
          <input
            placeholder="Search seeds..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <label className="row">
            <input
              type="checkbox"
              checked={onlyLow}
              onChange={(e) => setOnlyLow(e.target.checked)}
            />
            Low stock only
          </label>
        </div>
        {user?.isAdmin && (
          <button
            onClick={() => {
              setEditItem(null);
              setShowForm((s) => !s);
            }}
          >
            {showForm ? "Close Form" : "Add Seed"}
          </button>
        )}
      </div>

      {showForm && user?.isAdmin && (
        <SeedForm
          initial={editItem}
          onDone={() => {
            setShowForm(false);
            load();
          }}
        />
      )}
      {err && <p className="danger">{err}</p>}
      {msg && <p className="success">{msg}</p>}

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Unit</th>
            <th>Price</th>
            <th>Qty</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {list.map((s) => {
            const low = s.quantity <= (s.threshold ?? 10);
            return (
              <tr key={s._id}>
                <td>{s.name}</td>
                <td>{s.category || "-"}</td>
                <td>{s.unit}</td>
                <td>{s.price}</td>
                <td>{s.quantity}</td>
                <td>
                  {low ? (
                    <span className="chip danger">Low</span>
                  ) : (
                    <span className="chip success">OK</span>
                  )}
                </td>
                <td className="actions">
                  {user?.isAdmin ? (
                    <>
                      <button
                        onClick={() => {
                          setEditItem(s);
                          setShowForm(true);
                        }}
                      >
                        Edit
                      </button>
                      <button onClick={() => del(s._id)}>Delete</button>
                      <button onClick={() => adjust(s._id, 1)}>+1</button>
                      <button onClick={() => adjust(s._id, -1)}>-1</button>
                    </>
                  ) : (
                    <button onClick={() => placeOrder(s)}>Order</button>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
