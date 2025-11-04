import React, { useState } from "react";
import { API } from "../api";

export default function Signin({ setUser }) {
  const [form, setForm] = useState({ userId: "", password: "" });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/signin", form);
      setUser(res.data.user);
    } catch {
      alert("Invalid credentials!");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Signin</h3>
      <input className="form-control mb-2" placeholder="User ID"
        value={form.userId} onChange={e => setForm({ ...form, userId: e.target.value })} />
      <input type="password" className="form-control mb-2" placeholder="Password"
        value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
      <button className="btn btn-primary">Signin</button>
    </form>
  );
}
