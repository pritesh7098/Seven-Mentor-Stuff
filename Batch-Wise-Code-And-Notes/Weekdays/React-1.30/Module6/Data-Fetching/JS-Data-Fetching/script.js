// fetching the data with javascript
// First approach : Promise chaining with .then .catch and fetch

// let output = fetch("https://jsonplaceholder.typicode.com/users/1")
//   .then((response) => response.json())
//   .then((finalData) => {
//     console.log("the following shows the data for user1 : ");

//     console.log(finalData);
//   });

// console.log(output); // even after resolving the promise the result shows undefined - there is something but idk what it is ...

// do the same thing with async await

async function getUserData() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users/${id}");

  if (!response.ok) {
    throw console.error("something went wrong");
  }

  const data = await response.json();

  console.log("the final data : ");

  console.log(data);
}

getUserData("");
