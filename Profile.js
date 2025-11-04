import React from "react";

export default function Profile({ user }) {
  return (
    <div className="mt-4 p-3 border rounded">
      <h4>My Profile</h4>
      <p><b>User ID:</b> {user.userId}</p>
      <p><b>Name:</b> {user.name}</p>
    </div>
  );
}
