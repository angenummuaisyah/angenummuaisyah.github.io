const button = document.getElementById("helloButton");
const intro = document.getElementById("introduction");

const sayThanks = function() {
    intro.textContent = "hello! thanks for visiting my page!";
}

button.addEventListener("click" ,sayThanks);