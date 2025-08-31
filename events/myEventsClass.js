const EventEmitter = require("events");

class Chat extends EventEmitter {
    sendMessage(msg) {
        console.log(`message sent: ${msg}`);
        //emits an event
        this.emit("messageReceived", msg);
    }
}

const chat = new Chat();
chat.on("messageReceived", (msg) => {
    console.log(`New Message: ${msg}`);
});
//trigger event
chat.sendMessage("hey");
