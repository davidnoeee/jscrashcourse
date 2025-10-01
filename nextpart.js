// DOM = Document Object model -> Tree Structure

// this is the parent object of the browser
console.log(window);
/*
because window is toplevel its slay
window.alert(1);
alert(1);
stuff like localstorage and fetch api's etc. is all in here
document is the DOM
*/


// SELECTORS
// Single element Selector
console.log(document.getElementById("my-form"));
const form = document.getElementById("my-form");
console.log(form);

//JQuery is to select other stuff as ID, query selector is similar
console.log(document.querySelector("h1"));


// Multiple element selectors
console.log(document.querySelectorAll(".item"));

// this is not a nodelist but an htmlselection L bro
console.log(document.getElementsByClassName("item"));
console.log(document.getElementsByTagName("li"));

// generally use queryselector, queryselectorall, and sometimes getelementsbyid

const items = document.querySelectorAll(".item");
items.forEach((item) => console.log(item));

const ul = document.querySelector(".items");
//ul.remove();
//ul.lastElementChild.remove();
ul.firstElementChild.textContent = "Hello";
ul.children[1].innerText = "Brad";
ul.lastElementChild.innerHTML = "<h1>Hello</h1>";

const btn = document.querySelector(".btn");
//btn.style.background = "red";


btn.addEventListener("click", (e) => {
    e.preventDefault(); // add this so then the form is no longer actually submitting
    console.log("click");
    console.log(e.target);
    console.log(e.target.id);
    console.log(e.target.className);

    document.querySelector("#my-form").style.background = "#ccc"

    document.querySelector("body").classList.add("bg-dark");
    document.querySelector(".items").lastElementChild.innerHTML = "<h1>good morning</h1>"
});

btn.addEventListener("mouseover", (e) => {
    e.preventDefault();
    e.target.style.background = "red";
});

btn.addEventListener("mouseout", (e) => {
    e.preventDefault();
    e.target.style.background = "black";
});







