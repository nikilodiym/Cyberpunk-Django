
// PAGE LOAD ANIMATION
document.addEventListener("DOMContentLoaded", () => {
document.body.classList.add("fade-in");
});

// TYPE TERMINAL EFFECT
function typeText(el, text, speed = 30){
let i = 0;
function typing(){
if(i < text.length){
el.innerHTML += text[i];
i++;
setTimeout(typing, speed);
}
}
typing();
}

// FAKE TERMINAL AUTO RUN
window.onload = () => {
const term = document.querySelector(".terminal-text");
if(term){
typeText(term, "SYSTEM ONLINE...\nNEURAL LINK ESTABLISHED...\nACCESS GRANTED...");
}
};

// COUNTER ANIMATION
const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
let target = +counter.innerText;
let count = 0;

let update = () => {
if(count < target){
count++;
counter.innerText = count;
setTimeout(update, 20);
}
};

update();
});