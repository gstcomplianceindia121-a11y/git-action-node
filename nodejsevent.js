const EventEmitter = require ('events');

class MyEmitter extends EventEmitter {}

const myEmitter = new MyEmitter();
myEmitter.on('gamedone',()=>{
    console.log('Game Over! Start New One');
    setTimeout(() => {
        console.log("Please come on game lobby ! Its a Gentle reminder.")
    }, 3000);
});

console.log("The Game is started")

myEmitter.emit('gamedone');

console.log("The game is ongoing")