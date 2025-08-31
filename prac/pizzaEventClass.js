const EventEmitter = require("node:events");

class PizzaShop extends EventEmitter {
    constructor() {
        super();
        this.orderNum = 0;
    }
    takeOrder(qty, size) {
        this.orderNum++;
        this.emit("displayOrderNum", this.orderNum);
        this.emit("prepareOrder", qty, size);
    }
}

const pizzaShop = new PizzaShop();

pizzaShop.on("displayOrderNum", (num) => {
    console.log(`your order number is ${num}`);
});

pizzaShop.on("prepareOrder", (qty, size) => {
    if (size === "large") {
        console.log("you get a free coke");
    }
});

pizzaShop.on("prepareOrder", (qty, size) => {
    console.log(`preparing ${qty} ${size} pizzas`);
});

pizzaShop.takeOrder(1, "large");
pizzaShop.takeOrder(3, "small");