
let btn = document.querySelector(".has-dropdown a");
let dropdown = document.querySelector(".dropdown");

btn.onclick = function (e) {
    e.preventDefault();
    // dropdown.style.display = "block";
    dropdown.classList.toggle("moh");
};
let minus = document.querySelector(".minus")
let number = document.querySelector(".number")
let plus = document.querySelector(".plus")
minus.onclick = function () {
    number.innerHTML = number.innerHTML - 1;
}

plus.onclick = function () {
    number.innerHTML = Number(number.innerHTML) + 1;
}
let count = document.querySelector(".count");
let avatar = document.querySelector(".avatar");

let x = setInterval(function () {
    count.innerHTML -= 1;
    if (count.innerHTML == 0) {
        avatar.style.display = "block";
        clearInterval(x);
    }
}, 1000);


// console.log(btn);