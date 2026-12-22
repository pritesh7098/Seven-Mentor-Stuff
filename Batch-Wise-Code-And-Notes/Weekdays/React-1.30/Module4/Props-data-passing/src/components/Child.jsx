// Traditional approach with using props inside the method and calling it everytime when we need it

/* import React from "react";

function Child(props) {
  return (
    <div>
      <p>This is child component</p>
      <hr />

      <h2>User Info : </h2>

      <p>Name : {props.name}</p>
      <p>Age : {props.age}</p>
      <p> Eligible : {props.isEligible ? "eligible" : "not eligible "} </p>
    </div>
  );
}

export default Child; */

/* ---------------------------------------------- */

// destructuring approach

import React from "react";

function Child({ name, age, isEligible }) {
  return (
    <div>
      <h2>User info with destructuring : </h2>

      <p>Name : {name}</p>
      <p>Age : {age}</p>
      <p>Eligibility : {isEligible ? "Eligible" : "not eligible"}</p>
    </div>
  );
}

export default Child;
