import React, { useEffect, useState } from "react";
import { API } from "../api";

export default function PostList({ user }) {
  const [posts, setPosts] = useState([]);

  const fetchPosts = async () => {
    const res = await API.get("/posts");
    setPosts(res.data);
  };

  useEffect(() => { fetchPosts(); }, []);

  const handleDelete = async id => {
    await API.delete(`/posts/${id}`, { data: { userId: user.userId } });
    fetchPosts();
  };

  return (
    <div>
      <h3>All Posts</h3>
      {posts.map(post => (
        <div key={post.id} className="border p-3 mb-2 rounded">
          <h5>{post.title}</h5>
          <p>{post.content}</p>
          <small>By {post.authorName}</small>
          {user.userId === post.authorId && (
            <button onClick={() => handleDelete(post.id)} className="btn btn-danger btn-sm float-end">
              Delete
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
