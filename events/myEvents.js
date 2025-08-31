const EventEmitter = require("node:events");

//create an instance of EventEmitter
const eventEmitter = new EventEmitter();

//attach event listner
eventEmitter.on("greet", (name = "guest") => {
    console.log(`Welcome ${name}`);
});

//emit the event
eventEmitter.emit("greet", "prachi");

//if we want to get an event emitted only once, we can use once instead of on
eventEmitter.once("pushnotify", () => {
    console.log("push notification sent");
});

eventEmitter.emit("pushnotify");
eventEmitter.emit("pushnotify");
eventEmitter.emit("greet");

//usecases for once: for notifying that a new user has joined or existing user has left, etc

const testListener = () => {
    console.log("i am a  test listener");
};
eventEmitter.on("test", testListener);

// at this point, there is only 1 listener listening to test event 
eventEmitter.emit("test");

eventEmitter.on("test", () => {
    console.log("i am test listner 2");
});


// at this point, there are 2 listeners listening to test event 
eventEmitter.emit("test");

console.log(eventEmitter.listeners("test"));

// stop  listening to an event, below this line of code we cant emit the specific event again for a specific listner
eventEmitter.removeListener("test", testListener);

// to check how many listeners are listening for a specific event
console.log(eventEmitter.listeners("test"));
eventEmitter.emit("test");
