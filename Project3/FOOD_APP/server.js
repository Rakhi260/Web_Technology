const express = require("express");
const app = express();
const path = require("path");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/", function (req, res) {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/menu", function (req, res) {
    res.sendFile(path.join(__dirname, "public", "menu.html"));
});

let cartData = [];

app.post("/saveCart", function (req, res) {
    cartData = req.body;
    res.send("Cart saved");
});

app.get("/getCart", function (req, res) {
    res.send(cartData);
});

app.listen(3000, function () {
    console.log("Server running at http://localhost:3000");
});