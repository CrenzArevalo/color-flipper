// 1. The Data: Define our colors
const colors = ["green", "red", "blue", "yellow", "purple", "orange", "pink", "cyan", "orange", 
                "magenta", "lime", "teal", "indigo", "violet", "brown", "gray", "black"];

// 2. The Selectors: Link our JS to the HTML elements
const btn = document.getElementById("btn");
const message = document.getElementById("message");

// 3. The Logic: Listen for the click
btn.addEventListener("click", function () {
  const randomNumber = getRandomNumber();
  const selectedColor = colors[randomNumber];
  
  document.body.style.backgroundColor = selectedColor;
  console.log(message);
  message.textContent = `Color Appear: ${selectedColor}`;

if (selectedColor === "black") {
    message.style.color = "white";
  } else {
    message.style.color = "inherit";
  }
});

// Helper function to generate a random index
function getRandomNumber() {
  return Math.floor(Math.random() * colors.length);
}