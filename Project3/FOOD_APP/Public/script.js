let items = ["Pizza - 200", "Burger - 100", "Pasta - 150"];

let cart = [];
let total = 0;

function showMenu() {
    let menu = document.getElementById("menu");

    for (let i = 0; i < items.length; i++) {
        let btn = document.createElement("button");

        btn.innerText = items[i];

        btn.onclick = function () {
            addItem(items[i]);
        };

        menu.appendChild(btn);
        menu.appendChild(document.createElement("br"));
    }
}

function addItem(item) {
    cart.push(item);

    let price = item.split(" - ")[1];
    total = total + Number(price);

    showCart();
}

function showCart() {
    let list = document.getElementById("cart");
    list.innerHTML = "";

    for (let i = 0; i < cart.length; i++) {
        let li = document.createElement("li");

        li.innerText = cart[i] + " ";

        let btn = document.createElement("button");
        btn.innerText = "Remove";

        btn.onclick = function () {
            removeItem(i);
        };

        li.appendChild(btn);
        list.appendChild(li);
    }

    document.getElementById("total").innerText = total;
}

function removeItem(index) {
    let item = cart[index];

    let price = item.split(" - ")[1];
    total = total - Number(price);

    cart.splice(index, 1);

    showCart();
}

function generateBill() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        alert("Your total bill is RS" + total);
    }
}

showMenu();