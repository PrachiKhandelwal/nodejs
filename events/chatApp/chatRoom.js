const EventEmitter = require("node:events");

class ChatRoom extends EventEmitter {
    constructor() {
        super();
        this.users = new Set();
    }
    join(user) {
        this.users.add(user);
        this.emit("join", user);
    }
    sendMessage(user, msg) {
        if (this.users.has(user)) {
            this.emit("message", user, msg);
        } else {
            console.error(`${user} is not in chat.`);
        }
    }
    leaveChat(user) {
        if (this.users.has(user)) {
            this.users.delete(user);
            this.emit("leave", user);
        } else {
            console.error(`${user} is not in chat.`);
        }
    }
}

module.exports = ChatRoom;