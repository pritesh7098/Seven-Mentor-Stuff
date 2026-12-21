// import React, { useEffect, useState } from "react";

// function UserData() {
//   // step 1 : defining the states

//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, seterror] = useState(null);

//   // step 2 : Defining the fetch logic / side effect so we have to use useEffect in this case

//   useEffect(() => {
//     fetch("https://jsonplaceholder.typicode.com/users/1")
//       .then((response) => {
//         if (!response.ok) {
//           throw new Error("something went wrong ");

//           /* console.log("error"); */
//         }
//         return response.json();
//       })
//       .then((data) => {
//         /* console.log((data));
//          */

//         setUser(data);
//       })
//       .catch((error) => {
//         seterror(error.message);
//       })
//       .finally(() => {
//         setLoading(false);
//       });
//   }, []);

//   // step 3 : Working with UI

//   if (loading) return <p>Loading the data ... </p>;
//   if (error) return <p>Error : {error}</p>;

//   return (
//     <div>
//       <h2>Data For user 1 </h2>
//       <hr />

//       <h3>user name : {user.name} </h3>
//       <h3>user email : {user.email} </h3>
//     </div>
//   );
// }

// export default UserData;

/* ---------------------------------------------------- */

// With axios

import React, { useEffect, useState } from "react";
import axios from "axios"; /* external library */

function UserData() {
  // step 1 : defining the states

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, seterror] = useState(null);

  // step 2 : Defining the fetch logic / side effect so we have to use useEffect in this case

  useEffect(() => {
    // instead of fetch we use axios now
    axios
      .get("https://jsonplaceholder.typicode.com/users/1")

      .then((response) => {
        setUser(response.data);

        console.log("flow goes here ");
      })
      .catch((error) => {
        seterror(error.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // step 3 : Working with UI

  if (loading) return <p>Loading the data ... </p>;
  if (error) return <p>Error : {error}</p>;

  return (
    <div>
      <h2>Data For user 1 </h2>
      <hr />

      <h3>user name : {user.name} </h3>
      <h3>user email : {user.email} </h3>
    </div>
  );
}

export default UserData;
