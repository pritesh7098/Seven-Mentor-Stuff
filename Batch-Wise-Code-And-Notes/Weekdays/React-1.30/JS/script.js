let count = 0; // by default = 0

// ref variables for targetting the html elements

let countDisplay = document.getElementById("count");

let increment = document.getElementById("inc");

let decrement = document.getElementById("dec");

let reset = document.getElementById("reset");

// logic

function updateUI() {
  countDisplay.textContent = count;
}

increment.addEventListener("click", () => {
  count++;
  updateUI();
});

decrement.addEventListener("click", () => {
  count--;
  updateUI();
});

reset.addEventListener("click", () => {
  count = 0;
  updateUI();
});
