const button = document.getElementById('btn')
const counterDisplay = document.getElementById('counter-display')
let cookieCounter = 0;


button.addEventListener("click", increaseCounter)

// button.addEventListener("click", doSomething)

// function doSomething() {
//     alert("Hello World!");
// }

function increaseCounter() {
    cookieCounter++
    counterDisplay.innerText = cookieCounter
}