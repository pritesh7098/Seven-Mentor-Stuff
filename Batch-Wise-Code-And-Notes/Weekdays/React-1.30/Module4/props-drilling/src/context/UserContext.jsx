// step 1 : initializing the context

import { createContext, useContext } from "react";

const userContext = createContext(null);

// step 2 : created a provider inside App.jsx

function UserContext() {
  let user = {
    name: "rahul",
    email: "rahul@gmail.com",
  };

  return (
    <userContext.Provider value={user}>
      <Dashboard />
    </userContext.Provider>
  );
}

export default UserContext;

/* ------------------------ */

// All child components you can mention them in components folder as well

function Dashboard() {
  return (
    <>
      <h1>This is Dashboard</h1>
      <hr />
      <Profile />
    </>
  );
}

function Profile() {
  return (
    <>
      <UserDetails />
    </>
  );
}

function UserDetails() {
  return (
    <>
      <UserName />
    </>
  );
}

/* comp which actually needs the value */

function UserName() {
  const user = useContext(userContext);

  return (
    <>
      <h1>This is The final data : </h1>
      <h2>Name : {user.name}</h2>
      <h2>Email : {user.email}</h2>
    </>
  );
}
