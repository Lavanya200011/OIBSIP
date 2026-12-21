
var display = document.getElementById("display");

var numbers = document.querySelectorAll(".number");
var operators = document.querySelectorAll(".operator");

var firstNumber = 0;
var sign = "";
var newNumber = false;

// Number buttons
for (var i = 0; i < numbers.length; i++) {
    numbers[i].addEventListener("click", function() {
        addNumber(this.innerText);
    });
}

function addNumber(num) {
    if (newNumber || display.value == "Error") {
        display.value = "0";
        newNumber = false;
    }

    if (num == ".") {
        if (!display.value.includes(".")) {
            display.value += ".";
        }
    } else if (display.value == "0") {
        display.value = num;
    } else {
        display.value += num;
    }
}

// Operator buttons
for (var i = 0; i < operators.length; i++) {
    operators[i].addEventListener("click", function() {
        selectOperator(this.value);
    });
}

function selectOperator(op) {
    if (display.value == "Error") {
        return;
    }

    if (sign != "" && newNumber == false) {
        calculate();
    }

    if (display.value == "Error") {
        return;
    }

    firstNumber = parseFloat(display.value);
    sign = op;
    newNumber = true;
}

function calculate() {
    if (sign == "" || newNumber == true) {
        return;
    }

    var secondNumber = parseFloat(display.value);
    var result;

    switch (sign) {
        case "+":
            result = firstNumber + secondNumber;
            break;

        case "-":
            result = firstNumber - secondNumber;
            break;

        case "*":
            result = firstNumber * secondNumber;
            break;

        case "/":
            if (secondNumber == 0) {
                result = "Error";
            } else {
                result = firstNumber / secondNumber;
            }
            break;
    }

    display.value = result;
    sign = "";
    newNumber = true;
}

document.getElementById("equal").addEventListener("click", calculate);

// Clear button
document.getElementById("clear").addEventListener("click", function() {
    display.value = "0";
    firstNumber = 0;
    sign = "";
    newNumber = false;
});

// Backspace button
document.getElementById("back").addEventListener("click", function() {
    if (newNumber && sign != "") {
        return;
    }

    if (display.value == "Error") {
        display.value = "0";
    } else {
        display.value = display.value.slice(0, -1);
    }

    if (display.value == "" || display.value == "-") {
        display.value = "0";
    }

    newNumber = false;
});
