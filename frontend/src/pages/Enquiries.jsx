import React from "react";
import { useEffect, useState } from "react";
import { api } from "../lib/api.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function Enquiries() {
  const { user, token } = useAuth();
  const [seeds, setSeeds] = useState([]);
  const [list, setList] = useState([]);
  const [form, setForm] = useState({ name:"", phone:"", email:"", message:"", seedId:"" });
  const [err, setErr] = useState("");
  const [ok, setOk] = useState("");

  const load = async () => {
    const sd = await api("/seeds");
    setSeeds(sd);
    if (user?.isAdmin) {
      const enq = await api("/enquiries", { token });
      setList(enq);
    }
  };

  useEffect(() => { load(); }, [user]);

  const submit = async (e) => {
    e.preventDefault();
    setErr(""); setOk("");
    try {
      await api("/enquiries", { method: "POST", body: form });
      setOk("Enquiry submitted!");
      setForm({ name:"", phone:"", email:"", message:"", seedId:"" });
    } catch (e) { setErr(e.message); }
  };

  const setStatus = async (id, status) => {
    await api(`/enquiries/${id}`, { method: "PATCH", body: { status }, token });
    load();
  };

  return (
    <div className="grid">
      <div className="card">
        <h4>Submit Enquiry (Public)</h4>
        {err && <p className="danger">{err}</p>}
        {ok && <p className="success">{ok}</p>}
        <form onSubmit={submit}>
          <div className="row">
            <input placeholder="Your name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required />
            <input placeholder="Phone" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} required />
          </div>
          <div className="row">
            <input placeholder="Email (optional)" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
            <select value={form.seedId} onChange={e=>setForm({...form,seedId:e.target.value})}>
              <option value="">Select seed (optional)</option>
              {seeds.map(s => <option value={s._id} key={s._id}>{s.name}</option>)}
            </select>
          </div>
          <textarea placeholder="Message" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} />
          <button type="submit">Send Enquiry</button>
        </form>
      </div>

      {user?.isAdmin && (
        <div className="card">
          <h4>Enquiries (Admin)</h4>
          <table>
            <thead>
              <tr><th>Name</th><th>Phone</th><th>Seed</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {list.map(e => (
                <tr key={e._id}>
                  <td>{e.name}</td>
                  <td>{e.phone}</td>
                  <td>{e.seedId ? e.seedId.name : "-"}</td>
                  <td>{e.status}</td>
                  <td className="actions">
                    <button onClick={()=>setStatus(e._id, "in_progress")}>In Progress</button>
                    <button onClick={()=>setStatus(e._id, "closed")}>Close</button>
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
