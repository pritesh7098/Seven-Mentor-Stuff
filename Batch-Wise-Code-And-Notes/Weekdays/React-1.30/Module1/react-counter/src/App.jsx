import React, { useState } from "react";

function App() {
  // Business logic

  // let count = 10 ;

  // hooks - useState

  const [count, setCount] = useState(0); // default values set to 0

  const Increment = () => {
    setCount(count + 1);
  };

  // UI Showcase

  return (
    <div>
      <h1>Counter app in reactJS</h1>
      <hr />

      <h2>Count : {count} </h2>
      <button onClick={Increment}>+</button>
      <button onClick={() => setCount(count - 1)}>-</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

export default App;
