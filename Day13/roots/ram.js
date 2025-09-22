const express = require("express");
const userrouter = express.Router();
const userAuth = require("../middleware/userauth");
const user = require("../models/user");

userrouter.get("/",userAuth, async (req,res)=>{ // here first "userAuth" code will be run after it runs succesfully then only it will enter into this block.
    try{
        // here we have to do the validation, becoz if any user login successfully and and sends another request to open the chat application
        // in instagram, so we have to chech whether the request is send by the logged person or not, So earlier we will send the id and password
        // to the server for every request to verify the user, but it is not a good one becoz it has to call the database everytime the request
        // comes and it has to check the person by generating hashcode and compare it with the hashcode present in the database, so this will take
        // time to perform tasks. So we are not using this method now. Here we can solve this problem using the session_id, i.e when the user 
        // connects to the instagram we will allot a session_id to the user, and the request contains the session_id, so whenever the request 
        // comes the server will verify using the session_id. But there is problem with this also, we have to save the session_id in the database
        // and when the request comes we have to compare this request session_id with the session_id present in the database, and another problem
        // is we have to share the information of session_id and the data of the user to the multiple servers present in the clusters. this is the
        // problem of using the session_id. So to solve this problem we will use the tokens. Here the concept of Digital signature will come. For
        // example, if a person send the message to the another person, then we have to maintain the integrity of the message, i.e the message send
        // sender and the msg recieved by the reciever must have to be same, this is known as maintaining the message intigrity. No one have to 
        // change the message send by the sender while travelling. the changing of msg will have the multiple reasons, So this will be maintained
        // by the concept of Hashing, here we will generate the simple hashcode of the message and we will send the original msg and hashcode of the
        // msg by wrapping in single unit and the reciever will verify by converting the original msg into hashcode and comparing it with the hashcode
        // we sent in the unit, if both are same then the intigrity of the msg is maintained. But the hackers can change or replace the old msg by
        // new msg and hashcode of new msg in that unit and it will snet to the reciever, here the new problem is raising. So here we have to confirm
        // that who send the msg actually, So here by using the digital signature we will verify that the msg was original or any one interpreted it.
        // So here we will use the keys, i.e public key and private key. Here everyone contains the public key and private key, and everyone will
        // keep the private key with them only, and distributes the public key to the all servers. So if the message was encrypted by private key, then
        // it can be decrypted by the public key only and if the message was encrypted by private key, then it can be decrypted by the public key only.
        // So here we will encrypt the hashcode of the message with the private key and we will send the msg and encrypted hashcode to the server ,the server
        // will decrypt the encrypted hashcode using the users public key and it will generate the hashcode of the msg and compare it with the decrypted
        // hashcode, if both hashcodes are same then the msg is not changed/interpreted. but here the hacker will also contains the public key of the user 
        // and the hacker can decrypt the hashcode and creates new msg and generates the new hashcode of the msg & encryptes that hashcode and hacker will 
        // send the newly encrypted hashcode and new msg to the server, here the server will identify while decrypting the hashcode becoz the hashcoode wasn't 
        // encrypted using the private key , i.e the hacker encrypted the new hashcode, but he doesn't encrypted it with the private key, due to this reason the 
        // server will identify the msg sent was changed in between or not, i.e when the server decrypts the hashcode, the original hashcode won't come, changes 
        // will be observed in the hashcode when the server decrypts it using public key, random hashcode will come and this random hashcode won't be matched 
        // with the hashcode of the msg. This is the use of Digital signature, digital signature means encrypting the hashcode of msg with the private key or 
        // public key, by this if the hacker gets that msg also he can't do anything. Here hacker can't get the private key of the user, becoz we won't share 
        // that private key to anybody.

        // Here we are finding the information of the particular id by taking the id from the url, but from now we will use the cookie for this,
        // cookie contains the information of the user like id etc..., so we will take the id from the cookie as "playload.id". So here there is
        // no need to write the id in the url as "/user/:id", we will just write "/user" and the id will be taken from the cookie.
{/**
        const {token} = req.cookies; // here we have to write this code for every app.get(), app.post(), app.delete(), so here we are writing the same 
        // code in every block, so here we can use the middleware to minise our code. so here we will write this complete code in the userauth.js file.
        if(!token){
           throw new Error("token doesn't exist");
        };
        const playload = jwt.verify(token,"Rohit@123987$");

        const {_id} = playload;
        if(!_id){
           throw new Error("id is missing");
        };

        console.log(playload);
        const result = await user.findById(_id);

        res.send(result);
        if(!result){
           throw new Error("user doesn't exist");
        };
 */}
        //const result = await user.findById(req.params.id); // this is used to get the information of particular id person. 
        res.send(req.result); // here this result is came in another page, and we added the result in req.result in the userauth.js file.
    }
    catch(err){
        res.send("error"+err.message);
    }
})


userrouter.delete("/:id",userAuth, async (req,res)=>{
    try{ 
       await user.findByIdAndDelete(req.params.id); // this is used to delete the information of particular id person. 
       res.send("deleted successfully");
    }
    catch(err){
        res.send("error"+err.message);
    }
})


userrouter.patch("/",userAuth, async (req,res)=>{
    try{ 
       const {_id, ...update} = req.body  // this is used to update the information of particular id person. here we are destructuring the data
       // came from the frontend becoz we want separate the id from the rest of the data came from frontend.
       await user.findByIdAndUpdate(_id,update,{"runValidators":true}); // this is the format, first by seeing id it will confirm that which id should be updated and 
       // then it will update the information we send in update. And {"runValidators":true} is used to store the information like time of a particular user when the 
       // user is created and updated, etc...
       res.send("updated successfully");
    }
    catch(err){
        res.send("error"+err.message);
    }
})


module.exports = userrouter;