const previousDisplay = document.getElementById("previous-operand");
const currentDisplay = document.getElementById("current-operand");

const numberButtons = document.querySelectorAll("[data-number]");
const decimalButton = document.querySelector("[data-decimal]");
const operatorButtons = document.querySelectorAll("[data-operator]");
const equalsButton = document.querySelector("[data-action='equals']");
const clearButton = document.querySelector("[data-action='clear']");
const deleteButton = document.querySelector("[data-action='delete']");

let currentInput = "0";
let previousValue = null;
let selectedOperator = null;
let shouldResetDisplay = false;

function getOperatorSymbol(op) {
  switch (op) {
    case "+": return "+";
    case "-": return "−";
    case "*": return "×";
    case "/": return "÷";
    default: return "";
  }
}

function updateDisplay() {
  currentDisplay.textContent = currentInput;

  if (selectedOperator !== null && previousValue !== null) {
    previousDisplay.textContent = `${previousValue} ${getOperatorSymbol(selectedOperator)}`;
  } else {
    previousDisplay.textContent = "";
  }
}

function appendNumber(num) {
  if (currentInput === "Error" || shouldResetDisplay) {
    currentInput = num;
    shouldResetDisplay = false;
  } else if (currentInput === "0") {
    currentInput = num;
  } else {
    currentInput += num;
  }
  updateDisplay();
}

function appendDecimal() {
  if (currentInput === "Error" || shouldResetDisplay) {
    currentInput = "0.";
    shouldResetDisplay = false;
    updateDisplay();
    return;
  }

  if (!currentInput.includes(".")) {
    currentInput += ".";
    updateDisplay();
  }
}

function calculate() {
  if (selectedOperator === null || previousValue === null || currentInput === "Error") {
    return;
  }

  const currentValue = parseFloat(currentInput);
  let result;

  switch (selectedOperator) {
    case "+":
      result = previousValue + currentValue;
      break;
    case "-":
      result = previousValue - currentValue;
      break;
    case "*":
      result = previousValue * currentValue;
      break;
    case "/":
      if (currentValue === 0) {
        currentInput = "Error";
        previousValue = null;
        selectedOperator = null;
        shouldResetDisplay = true;
        updateDisplay();
        return;
      }
      result = previousValue / currentValue;
      break;
    default:
      return;
  }

  // Avoid long floating-point decimals like 0.30000000000000004
  currentInput = String(Number(result.toFixed(10)));
  previousValue = null;
  selectedOperator = null;
  shouldResetDisplay = true;
  updateDisplay();
}

function chooseOperator(op) {
  if (currentInput === "Error") {
    return;
  }

  // Evaluate previous step first so chaining like 5 + 3 × 2 works seamlessly
  if (selectedOperator !== null && !shouldResetDisplay) {
    calculate();
    if (currentInput === "Error") {
      return;
    }
  }

  previousValue = parseFloat(currentInput);
  selectedOperator = op;
  shouldResetDisplay = true;
  updateDisplay();
}

function clearCalculator() {
  currentInput = "0";
  previousValue = null;
  selectedOperator = null;
  shouldResetDisplay = false;
  updateDisplay();
}

function deleteLast() {
  if (currentInput === "Error" || shouldResetDisplay) {
    currentInput = "0";
    shouldResetDisplay = false;
    updateDisplay();
    return;
  }

  if (currentInput.length === 1) {
    currentInput = "0";
  } else {
    currentInput = currentInput.slice(0, -1);
  }
  updateDisplay();
}

numberButtons.forEach((button) => {
  button.addEventListener("click", () => {
    appendNumber(button.dataset.number);
  });
});

decimalButton.addEventListener("click", appendDecimal);

operatorButtons.forEach((button) => {
  button.addEventListener("click", () => {
    chooseOperator(button.dataset.operator);
  });
});

equalsButton.addEventListener("click", calculate);
clearButton.addEventListener("click", clearCalculator);
deleteButton.addEventListener("click", deleteLast);

updateDisplay();