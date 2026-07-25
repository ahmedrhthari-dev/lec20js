let modal = document.querySelector(".modal");
let close = document.querySelector(".modal-class");
console.log(modal);

setTimeout(function () {
    modal.classList.add("open");
}, 3000);
// setInterval(function () {
//     console.log("setInterval");
// }, 3000)
close.onclick = function () {
    modal.classList.remove("open");
};
let meat = document.querySelector(".meat");
let avatar = document.querySelector(".avatar");

let x = setInterval(function () {
    meat.innerHTML -= 1;
    if (meat.innerHTML == 0) {
        avatar.style.display = "block";
        clearInterval(x)
    }
}, 1000);  