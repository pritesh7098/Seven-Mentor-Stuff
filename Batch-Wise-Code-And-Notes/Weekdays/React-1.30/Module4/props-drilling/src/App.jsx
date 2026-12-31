// function App() {
//   return (
//     <>
//       <Parent />
//     </>
//   );
// }

import { createContext, useContext } from "react";
import UserContext from "./context/UserContext";

// export default App;

// /* -------------- */

// // parent

// function Parent() {
//   return (
//     <>
//       <Student name="sachin" email="s@gmail.com" age={23} />
//     </>
//   );
// }

// /* -------------------------------- */

// function Student({ name, email, age }) {
//   /*   ((name = "rahul"), (email = "rahul@gmail.com"), (age = 22)); */

//   /* It is possible to modify and update the props here but it is not recommended  */

//   return (
//     <div>
//       <h2>{name}</h2>
//       <h2>{email}</h2>
//       <h2>{age}</h2>
//     </div>
//   );
// }

/* -------------------------------------------- */

// special prop - children

// function Card({ children }) {
//   return (
//     <div
//       style={{
//         border: "2px solid black",
//         padding: "20px",
//         margin: "20px",
//         backgroundColor: "bisque",
//       }}
//     >
//       {/* here you can mention indivisual components or a children props so all the components who want to use this card layout can simply use it  */}

//       {children}
//     </div>
//   );
// }

// function App() {
//   return (
//     <>
//       <Card>
//         <h2>This is card 1 </h2>
//         <p>This is description for card 1</p>
//       </Card>

//       <br />
//       <hr />

//       <Card>
//         <h2>This is card 2 </h2>
//         <p>This is description for card 2</p>
//       </Card>

//       <br />
//       <hr />
//       <Card>
//         <h2>This is card 3 </h2>
//         <p>This is description for card 3</p>
//       </Card>
//     </>
//   );
// }

// export default App;

/* ---------------------------------------------------- */

// Props drilling with user name example

// function App() {
//   let user = {
//     name: "Sachin",
//     email: "sachin@gmail.com",
//   };

//   return (
//     <>
//       <h1>This is APP Component </h1>
//       <Dashboard user={user} />
//     </>
//   );
// }

// export default App;

/* -------------------------------------- */

// child components

// function Dashboard({ user }) {
//   return (
//     <>
//       <h1>This is Dashboard</h1>
//       <Profile user={user} />
//     </>
//   );
// }

// function Profile({ user }) {
//   return (
//     <>
//       <h1>This is Profile</h1>
//       <h2>{user.name}</h2>
//       <UserDetails user={user} />
//     </>
//   );
// }

// function UserDetails({ user }) {
//   return (
//     <>
//       <h1>This is userDetails</h1>
//       <UserName user={user} />
//     </>
//   );
// }

// function UserName({ user }) {
//   return (
//     <>
//       <h1>This is final component ( User name ) </h1>
//       <h2>Name : {user.name}</h2>
//       <h2>Name : {user.email}</h2>
//     </>
//   );
// }

/* ------------------------------------------------ */

// Context API

/* function App() {
  return (
    <>
      <h1>This is APP Component</h1>
      <UserContext />
    </>
  );
}

export default App; */

/* ----------------------------------------------------- */

