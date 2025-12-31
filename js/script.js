// let input = document.getElementById("input-box");
// let buttons = document.querySelectorAll("button");
// let string = "";
// console.log(string)
// let arr = Array.from(buttons);
// console.log(arr)
// arr.forEach(button => {
//     button.addEventListener("click", (e) => {
//         if (e.target.innerHtml == "=") {
//             string += eval(string);
//             input.value = string;
//         } else if (e.target.innerHtml == "Ac") {
//             string = "";
//             input.value = string;
//         } else if (e.target.innerHtml == "DE") {
//             string = string.substring(0, string.length - 1);
//         } else {
//             string += e.target.innerHtml;
//             input.value = string;
//         }
//     })
// })



// const inputBox = document.getElementById("input-box");
// const buttons = document.querySelectorAll("button");
// let currentExpression = "";

// buttons.forEach(button => {
//     button.addEventListener("click", (event) => {
//         const buttonText = event.target.textContent;

//         if (buttonText === "=") {
//             currentExpression = String(eval(currentExpression));
//             inputBox.value = currentExpression;
//         } else if (buttonText === "AC") {
//             currentExpression = "";
//             inputBox.value = currentExpression;
//         } else if (buttonText === "DE") {
//             currentExpression = currentExpression.slice(0, -1); // Use slice for removing last character
//             inputBox.value = currentExpression;
//         } else {
//             currentExpression += buttonText;
//             inputBox.value = currentExpression;
//         }
//     });
// });




const inputBox = document.getElementById("input-box");
const buttons = document.querySelectorAll("button");



let currentExpression = "";
function updateDisplay() {
    inputBox.value = currentExpression;
}

function handleButton(event) {
    const buttonValue = event.target.innerHTML;
    switch (buttonValue) {
        case "=":
            currentExpression = eval(currentExpression).toString();
            break;
        case "AC":
            currentExpression = "";
            break;
        case "DE":
            currentExpression = currentExpression.substring(0, currentExpression.length - 1);
            break;
        default:
            currentExpression += buttonValue;
            break;
    }
    updateDisplay();
}

buttons.forEach(button => {
    button.addEventListener("click", handleButton);
});


updateDisplay()