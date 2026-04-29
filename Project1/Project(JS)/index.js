const compliments = [
    "You are incredibly talented!",
    "You have a brilliant mind!",
    "You are stronger than you think",
    "You make the world better!",
    "Your smile is beautiful",
    "You are doing amazing today!"
];

const button = document.getElementById("btn");
const output = document.getElementById("output");

button.addEventListener("click",function(){

    const name = document.getElementById("nameInput").value;

    const randomIndex = Math.floor(Math.random() * compliments.length);

    if(name === ""){
        output.innerText = compliments[randomIndex];
    } else{
        output.innerText = name + " , " + compliments[randomIndex];
    }
})