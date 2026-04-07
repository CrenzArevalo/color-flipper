const hex = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];

const btn = document.getElementById("btn");
const message = document.getElementById("message");

btn.addEventListener("click", function () {
  let hexColor = "#";
  
  // A loop that runs 6 times to create a code like #A1B2C3
  for (let i = 0; i < 6; i++) {
    hexColor += hex[getRandomNumber()];
  }

  message.textContent = `Color Appear: ${hexColor}`;
  document.body.style.backgroundColor = hexColor;
});

function getRandomNumber() {
  return Math.floor(Math.random() * hex.length);
}