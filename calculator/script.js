let input = document.getElementById("inputBox");
let buttons = document.querySelectorAll("button");

let string = "";
let arr = Array.from(buttons);

arr.forEach(button => {
    button.addEventListener("click", (e) => {
        let value = e.target.innerHTML;
        handleInput(value);
    });
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        e.preventDefault();
        handleInput("=");
    } 
    else if (e.key === "Backspace") {
        handleInput("DEL");
    }
    else if ("0123456789+-*/.%".includes(e.key)) {
        handleInput(e.key);
    }
});

function handleInput(value) {
    const operators = "+-*/.%";

    if (value === "DEL") {
        string = string.slice(0, -1);
        input.value = string;
        return;
    }

    if (value === "AC") {
        string = "";
        input.value = "";
        return;
    }

    if (value === "=") {
        try {
            string = eval(string).toString();
            input.value = string;
        } catch {
            input.value = "Error";
        }
        return;
    }

    if (string === "" && operators.includes(value) && value !== "-") {
        return;
    }

    if (operators.includes(value) && operators.includes(string.slice(-1))) {
        return;
    }

    string += value;
    input.value = string;
}
