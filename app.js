// Display

const display = document.getElementById("display");

// All Buttons

const buttons = document.querySelectorAll("button");

// Store Current Input

let expression = "";

// Loop Through Every Button

buttons.forEach((button) => {

    button.addEventListener("click", () => {

        const value = button.innerText;

        // AC Button

        if (value === "AC") {

            expression = "";
            display.value = "";

        }

        // Delete Button

        else if (value === "DEL") {

            expression = expression.slice(0, -1);
            display.value = expression;

        }

        // Equal Button

        else if (value === "=") {

            calculate();

        }

        // Normal Buttons

        else {

            expression += value;
            display.value = expression;

        }

    });

});

// Function For Calculation

function calculate() {

    try {

        expression = eval(expression).toString();

        display.value = expression;

    }

    catch {

        display.value = "Error";

        expression = "";

    }

}

// Keyboard Support

document.addEventListener("keydown", (event) => {

    const key = event.key;

    // Numbers

    if (
        "0123456789+-*/.%".includes(key)
    ) {

        expression += key;

        display.value = expression;

    }

    // Enter

    else if (key === "Enter") {

        calculate();

    }

    // Backspace

    else if (key === "Backspace") {

        expression = expression.slice(0, -1);

        display.value = expression;

    }

    // Escape

    else if (key === "Escape") {

        expression = "";

        display.value = "";

    }

});