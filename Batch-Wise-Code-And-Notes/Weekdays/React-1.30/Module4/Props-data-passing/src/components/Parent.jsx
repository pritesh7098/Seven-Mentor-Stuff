import React from "react";
import Child from "./Child";
import User from "./User";

function Parent() {
  // logic

  /* let's called the object here */

  let user = {
    name: "Rahul",
    age: 22,
    city: "pune",
    pincode: 423603,
    Eligibility: true,
  };

  // UI
  return (
    <div>
      <h1>This is parent component</h1>
      <hr />

      <Child name="Rahul" age={22} isEligible={true} />
      <Child name="sachin" age={24} isEligible={true} />

      <User user={user} />

      <hr />
    </div>
  );
}

export default Parent;
