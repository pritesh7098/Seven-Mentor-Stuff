// code from notion docs 

// special children props

function Card({ children }) {
  return (
    <div
      style={{
        border: "2px solid red",
        padding: "20px",
        margin: "20px",
        backgroundColor: "bisque",
      }}
    >
      {children}
    </div>
  );
}

export default function App() {
  return (
    <>
      <Card>
        <h2>React Development</h2>
        <p>Learning component composition.</p>
      </Card>

      <Card>
        <h2>React Development</h2>
        <p>Learning component composition.</p>
      </Card>
    </>
  );
}



// basic example of props deilling

import { Children } from "react";

// function App() {
//   const user = {
//     name: "Rahul",
//     email: "rahul@gmail.com",
//   };

//   return <Dashboard user={user} />;
// }

// export default App;

// /* ------------------ */

// function Dashboard({ user }) {
//   return <Profile user={user} />;
// }

// function Profile({ user }) {
//   return <UserDetails user={user} />;
// }

// function UserDetails({ user }) {
//   return <UserInfo user={user} />;
// }

// /* userInfo Component */

// function UserInfo({ user }) {
//   return (
//     <div>
//       <h1>{user.name}</h1>
//       <h2>{user.email}</h2>
//     </div>
//   );
// }

/* --------------------------------- */

// avoid props drilling with component composition

function App() {
  const user = {
    name: "Rahul",
    email: "rahul@gmail.com",
  };
  return (
    <>
      <Dashboard>
        <UserName user={user} />
      </Dashboard>
    </>
  );
}

export default App;

// dashboard component

function Dashboard({ children }) {
  return (
    <div>
      <h1>Dashboard component</h1>
      {children}
    </div>
  );
}

// username function

function UserName({ user }) {
  return (
    <div>
      <h1>{user.name}</h1>
      <h2>{user.email}</h2>
    </div>
  );
}
