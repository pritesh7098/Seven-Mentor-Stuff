// import React, { useEffect, useState } from "react";

// function App() {
//   // business logic

//   const [count, setCount] = useState(10);

//   useEffect(() => {
//     // side effect logic

//     console.log("render only when the value changes");
//   }, [count]);

//   /* UC1 - without any dependency array the comp will render again and again and it will cause a significant problem.

// UC2 - with empty depenedency -

// UC3 -

//   */

//   // UI

//   return (
//     <div>
//       <h1>useEffect in react</h1>

//       <hr />

//       <h2>{count}</h2>
//     </div>
//   );
// }

// export default App;

/* --------------------------------------  */

import React, { useEffect, useState } from "react";

function App() {
  // Business logic

  // let count = 10 ;

  // hooks - useState

  const [count, setCount] = useState(0); // default values set to 0

  const Increment = () => {
    setCount(count + 1);
  };

  // useEffcet hook

  useEffect(() => {
    console.log("This will render everytime when the count changes ");

    console.log("current count is : ", count);
  });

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
