let count = 0;

const button = document.querySelector("#btn");
const button1 = document.querySelector("#btn1");
const button2 = document.querySelector("#btn2");
const h2 = document.querySelector("#count");

button.addEventListener("click", addCount);
button1.addEventListener("click", decreaseCount);
button2.addEventListener("click", resetCount);

function updateDisplay() {
  if (count === 108) {
    h2.innerText = "Om Namah Shivaay 🙏 Target 108 completed";
    h2.style.color = "magenta";
  } else {
    h2.innerText = `Om Namah Shivaay: ${count}`;
    h2.style.color = "black";
  }
}

function addCount() {
  if (count < 108) {
    count++;
    updateDisplay();
  }
}

function decreaseCount() {
  if (count > 0) count--;
  updateDisplay();
}

function resetCount() {
  count = 0;
  updateDisplay();
}
