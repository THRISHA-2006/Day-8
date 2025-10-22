
const greeting = "Hello";
function add(a, b) {
    return a + b;
}
class Message {
    show(msg) {
        return `Message: ${msg}`;
    }
}
export { greeting, add };
export default Message;


import Msg, { greeting, add } from './file1.js';

console.log(greeting);
console.log(add(5, 10));

const message = new Msg();
console.log(message.show("Welcome"));
