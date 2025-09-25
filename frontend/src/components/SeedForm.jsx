import React from "react";
import { useEffect, useState } from "react";
import { api } from "../lib/api.js";
import { useAuth } from "../context/AuthContext.jsx";

const empty = { name: "", description: "", category: "", unit: "kg", price: 0, quantity: 0, threshold: 10 };

export default function SeedForm({ initial, onDone }) {
  const [form, setForm] = useState(initial || empty);
  const [err, setErr] = useState("");
  const { token } = useAuth();

  useEffect(() => setForm(initial || empty), [initial]);

  const save = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      if (initial?._id) {
        await api(`/seeds/${initial._id}`, { method: "PUT", body: form, token });
      } else {
        await api("/seeds", { method: "POST", body: form, token });
      }
      onDone?.();
    } catch (e) {
      setErr(e.message);
    }
  };

  return (
    <form onSubmit={save} className="card">
      <h4>{initial?._id ? "Edit Seed" : "Add Seed"}</h4>
      {err && <p className="danger">{err}</p>}
      <div className="row">
        <input placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required />
        <input placeholder="Category" value={form.category} onChange={e=>setForm({...form,category:e.target.value})} />
        <input placeholder="Unit" value={form.unit} onChange={e=>setForm({...form,unit:e.target.value})} />
      </div>
      <textarea placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} />
      <div className="row">
        <input type="number" placeholder="Price" value={form.price} onChange={e=>setForm({...form,price:+e.target.value})} required />
        <input type="number" placeholder="Quantity" value={form.quantity} onChange={e=>setForm({...form,quantity:+e.target.value})} required />
        <input type="number" placeholder="Low-stock threshold" value={form.threshold} onChange={e=>setForm({...form,threshold:+e.target.value})} />
      </div>
      <button type="submit">{initial?._id ? "Update" : "Create"}</button>
    </form>
  );
}
