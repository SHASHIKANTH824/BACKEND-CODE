const sum = require("./sum"); 
const sub = require("./sub"); // here by doing this multiple files can import this functions. by this we made optimisation.
const mul = require("./mul"); 

// the name of this file must be index.js
module.exports = {sum, sub, mul};