 //counter1
const counter1 = document.getElementById("counter1");

let count1 = 0;
const target1 = 500;

const interval = setInterval(() => {
    count1 +=5;

    counter1.textContent = count1 + "+";

    if (count1 >= target1) {
        clearInterval(interval);
    }
}, 40);

 //counter2

const counter2 = document.getElementById("counter2");

let count2 = 0;
const target2 = 50;

const interval2 = setInterval(() => {
    count2 +=1;

    counter2.textContent = count2 + "+";

    if (count2 >= target2) {
        clearInterval(interval2);
    }
}, 80);

 //counter3

const counter3 = document.getElementById("counter3");

let count3 = 0;
const target3 = 16;

const interval3 = setInterval(() => {
    count3 +=1 ;

    counter3.textContent = count3 + "+";

    if (count3 >= target3) {
        clearInterval(interval3);
    }
}, 200);


inscription.addEventListener("click", function() {
    const position = langues.offsetTop - 320;

    window.scrollTo({
        top: position,
        behavior: "smooth"
    });
});