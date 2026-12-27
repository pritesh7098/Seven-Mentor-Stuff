// basic boilerplate for react

import React, { useState } from "react";

function App() {
  // Business logic - all the logic will appear in this block

  // React - useState -> store current value

  const [count, setCount] = useState(0);

  // JS - let count = 0 ;

  // UI Showcase - all the things we have to show on UI will appear here

  return (
    <>
      <h1>Welcome to react weekend batch</h1>
      <hr />

      <h2>Count : {count} </h2>
      <button type="button" onClick={() => setCount(count + 1)}>
        Increment
      </button>


{/* try to do for decrement  */}

    </>
  );
}

export default App;
