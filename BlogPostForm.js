import React, { useState } from "react";
import { API } from "../api";

export default function BlogPostForm({ user }) {
  const [form, setForm] = useState({ title: "", content: "" });

  const handleSubmit = async e => {
    e.preventDefault();
    await API.post("/posts", {
      ...form,
      authorId: user.userId,
      authorName: user.name,
    });
    alert("Post created!");
    setForm({ title: "", content: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="my-4">
      <h3>Create Post</h3>
      <input className="form-control mb-2" placeholder="Title"
        value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
      <textarea className="form-control mb-2" placeholder="Content"
        value={form.content} onChange={e => setForm({ ...form, content: e.target.value })}></textarea>
      <button className="btn btn-success">Post</button>
    </form>
  );
}
