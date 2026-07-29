function resizeDisplay() {
  let len = display.textContent.length;
  if (len > 12) {
    display.style.fontSize = "1.2rem";
  } else if (len > 8) {
    display.style.fontSize = "1.8rem";
  } else {
    display.style.fontSize = "2.5rem";
  }
}
const numberBtn = document.querySelectorAll(".num-btn");
let display = document.getElementById("display");

numberBtn.forEach(function (btn) {
  btn.addEventListener("click", function () {
    let value = btn.textContent;
    display.textContent = display.textContent + value;
    resizeDisplay()
  });
});

const operatorBtns = document.querySelectorAll(".operator-btn");
operatorBtns.forEach(function (operatorBtn) {
  operatorBtn.addEventListener("click", function () {
    let value = operatorBtn.textContent;
    display.textContent = display.textContent + value;
    resizeDisplay()
 });
});
const equalBtn = document.querySelector(".equal-btn");
equalBtn.addEventListener("click", function () {
  let parts;
  let operator;

  if (display.textContent.includes("+")) {
    parts = display.textContent.split("+");
    operator = "+";
  } else if (display.textContent.includes("-")) {
    parts = display.textContent.split("-");
    operator = "-";
  } else if (display.textContent.includes("×")) {
    parts = display.textContent.split("×");
    operator = "×";
  } else if (display.textContent.includes("÷")) {
    parts = display.textContent.split("÷");
    operator = "÷";
  } else if (display.textContent.includes("%")) {
    parts = display.textContent.split("%");
    operator = "%";
  }
  
  let firstNumber = Number(parts[0]);
  let secondNumber = Number(parts[1]);
  let result;

  if (operator === "+") {
    result = firstNumber + secondNumber;
  } else if (operator === "-") {
    result = firstNumber - secondNumber;
  } else if (operator === "×") {
    result = firstNumber * secondNumber;
  } else if (operator === "÷") {
    result = firstNumber / secondNumber;
  } else if (operator === "%") {
    result = firstNumber % secondNumber;
  }

  display.textContent = result;
  resizeDisplay()
});