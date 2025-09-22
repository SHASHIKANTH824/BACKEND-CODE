const jwt = require("jsonwebtoken");
const user = require("../models/user");
const redisclient = require("../config/redis");

const userAuth = async (req,res,next)=>{
    try{
        const {token} = req.cookies;
        if(!token){
           throw new Error("token doesn't exist");
        };
       // const playload = jwt.verify(token,"Rohit@123987$"); here also we are using the secret key directly, we will remove it and we will store
       // it in the .env file and we will use it from there. 
       const playload = jwt.verify(token, process.env.SECRET_KEY); // here this "process.env" is the global object.

        const {_id} = playload;
        if(!_id){
           throw new Error("id is missing");
        };

        console.log(playload);
        const result = await user.findById(_id);

        if(!result){
           throw new Error("user doesn't exist");
        };
 
        const isblocked = await redisclient.exists(`token:${token}`); // here we are checking the toke is present in redis (blocklist) or not.
        if(isblocked)
            throw new Error("Invalid token");
            

        req.result = result; // here we have to use this result in other page, so we will added it in the req object by creating a new key result 
        // as req.result and we added the result as the value in it. 

        next();
    }
    catch(err){
        res.send("Error: "+err.message);
    }
}

module.exports = userAuth;