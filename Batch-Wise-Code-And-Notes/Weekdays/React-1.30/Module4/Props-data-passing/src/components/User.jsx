import React from "react";

function User({ user }) {
  return (
    <div>
      <h2>This card holds a user info from object </h2>
      <hr />

      <p>{user.name}</p>
      <p>{user.age}</p>
      <p>{user.city}</p>
      <p>{user.pincode}</p>
      <p>{user.eligibility ? "yes" : "no"}</p>
    </div>
  );
}

export default User;
