const countDisplay = document.getElementById("Count");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");

let count = 0;

increaseBtn.addEventListener("click",function(){

    count++;
    countDisplay.innerText = count;

})

decreaseBtn.addEventListener("click",function(){

    count--;
    countDisplay.innerText = count;

})

resetBtn.addEventListener("click",function(){

    count=0;
    countDisplay.innerText = count;

})