import React, { useState } from "react";

// Building the basic custom hook from the scratch

// step 1 : Define the hook

function useCounter(initialValue = 0) {
  // logic

  const [count, setCount] = useState(initialValue);

  const Increment = () => setCount(count + 1);

  return { count, Increment };
}

/* ---------------------------------------------- */

// UI

function App() {
  const { count, Increment } = useCounter();

  return (
    <div>
      <h1>Custom hooks in react</h1>
      <hr />

      <h2>Count : {count}</h2>

      <br />

      <button onClick={Increment}>Increase</button>
    </div>
  );
}

export default App;
