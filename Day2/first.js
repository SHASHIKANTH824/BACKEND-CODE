{/*
    Difference between the cjs and esm (mjs) modules:
    1) cjs module: It is the oldest way, and still this is followed in industries. In this we use require() and module.exports, it is synchronous 
    i.e if there multiple require() statements then it will wait for the first one to complete and then execute second one. This will work in 
    non-strict mode.

    2) esm (mjs) module: It is the new way. In this we use import and export and it is asynchronous task, i.e multiple import() statements will
    work parallely. This will work in strict-mode.

    

const sum = require("./current/sum"); // here doing this is not a good habit, so we will write this complete code in a searate file.
const sub = require("./current/sub");
const mul = require("./current/mul");  */}

const {sum, sub, mul} = require("./current") // here we didn't write the " /index " after ./current becoz in Node js there is a rule, i.e in a 
// folder the all exports will be written in the index.js file and the Node js will automatically search all exports in index.js file by default
// even though we didn't write the /index . But if the name of all exports is not index.js then we have to mention the name of the file expicitily, 
// otherwise it will give error.

sum(3,4);
sub(3,4);
mul(3,4);