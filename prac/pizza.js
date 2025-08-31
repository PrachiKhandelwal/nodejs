const EventEmitter = require("node:events");

const eventEmitter = new EventEmitter();

eventEmitter.on("placeOrder", (size, qty) => {
    console.log(`Preparing ${qty} ${size} pizza.`);
});

eventEmitter.on("placeOrder", (size) => {
    if (size === "large") {
        console.log("you get a free coke");
    }
});

eventEmitter.emit('placeOrder','large',5);