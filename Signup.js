import React, { useState } from "react";
import { API } from "../api";

export default function Signup() {
  const [form, setForm] = useState({ userId: "", name: "", password: "" });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await API.post("/auth/signup", form);
      alert("Signup successful!");
      setForm({ userId: "", name: "", password: "" });
    } catch {
      alert("User already exists!");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-3">
      <h3>Signup</h3>
      <input className="form-control mb-2" placeholder="User ID"
        value={form.userId} onChange={e => setForm({ ...form, userId: e.target.value })} />
      <input className="form-control mb-2" placeholder="Name"
        value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
      <input type="password" className="form-control mb-2" placeholder="Password"
        value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
      <button className="btn btn-success">Signup</button>
    </form>
  );
}
