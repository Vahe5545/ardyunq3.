
// HTML տարրերի որոնում ID-ով
let title = document.getElementById("title");
let input = document.getElementById("name");
let result = document.getElementById("result");

// HTML տարրի որոնում CLASS-ով
let info = document.getElementsByClassName("info");

// HTML տարրերի որոնում անունով
let buttons = document.getElementsByTagName("button");

// Փոփոխականի վերագրում և տեքստի փոփոխում
info[0].textContent = "Մենք աշխատում ենք DOM-ի միջոցով";

// Ատրիբուտի փոփոխում
input.setAttribute("placeholder", "Գրեք ձեր անունը");

// Առաջին կոճակի իրադարձություն
buttons[0].addEventListener("click", function() {

    title.textContent = "Վերնագիրը փոխվեց";

    // this-ը հղում է կատարում սեղմված կոճակին
    this.textContent = "Փոփոխված է";

    this.style.backgroundColor = "green";
});

// Երկրորդ կոճակի իրադարձություն
buttons[1].addEventListener("click", function() {

    let name = input.value;

    if (name === "") {
        result.textContent = "Խնդրում ենք գրել անունը";
    } else {
        result.textContent = "Բարև, " + name;
    }

    // this ցուցիչի օգտագործում
    this.textContent = "Սեղմված է";
});

// Input-ի իրադարձություն
input.addEventListener("input", function() {

    result.textContent = "Դուք գրում եք՝ " + this.value;

});
