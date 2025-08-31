const ChatRoom = require("./chatRoom");

const chatRoom = new ChatRoom();

chatRoom.on("join", (user) => {
    console.log(`${user} has joined the chat.`);
});

chatRoom.on("message", (user, msg) => {
    console.log(`${user}: ${msg}`);
});

chatRoom.on("leave", (user) => {
    console.log(`${user} has left the chat.`);
});
chatRoom.join("Alice");
chatRoom.sendMessage("Ray", "hey alice");
chatRoom.join("Ray");
chatRoom.sendMessage("Alice", "Hi Ray");
chatRoom.sendMessage("Ray", "hey, whats up !");
chatRoom.leaveChat("Alice");
chatRoom.sendMessage("Alice", "This message will not be sent.");
chatRoom.leaveChat("Bob");
chatRoom.leaveChat("Ray");
