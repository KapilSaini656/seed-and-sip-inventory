import React from "react";
import { useEffect, useState } from "react";
import { api } from "../lib/api.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function Dashboard() {
  const { token } = useAuth();
  const [seeds, setSeeds] = useState([]);
  const [enquiries, setEnquiries] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const sd = await api("/seeds");
        setSeeds(sd);
        try {
          const enq = await api("/enquiries", { token });
          setEnquiries(enq);
        } catch {}
      } catch {}
    })();
  }, [token]);

  const low = seeds.filter(s => s.quantity <= (s.threshold ?? 10));

  return (
    <div className="grid">
      <div className="card">
        <h4>Total Seeds</h4>
        <p><strong>{seeds.length}</strong></p>
      </div>
      <div className="card">
        <h4>Low Stock</h4>
        <p><strong>{low.length}</strong></p>
      </div>
      <div className="card">
        <h4>Enquiries</h4>
        <p><strong>{enquiries.length}</strong></p>
      </div>
    </div>
  );
}
