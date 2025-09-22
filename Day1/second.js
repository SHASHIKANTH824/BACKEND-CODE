console.log("sitaa")

function sum(a,b){
    console.log(a+b);
}

module.exports= sum; // by doing this we can call this function from another file. here we also need to store the require statement in a variable in main file.
// here if more than one function is present then we can export them like - {sum, sub, mul}  and we have to write the require statement as -
// const {sum, sub, mul} = require("./second"). here this module.exports is an empty object. here we can also export as " modole.exports.sum = sum "