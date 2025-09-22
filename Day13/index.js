// Neat way of writing the mongoDB and mongoose code

const express = require("express");
const app = express();
const main = require("./database");
const user = require("./models/user");
const validateuser = require("./models/validate");
const validator = require("validator");
const bcrypt = require("bcrypt");
const cookieparser = require("cookie-parser");
const jwt = require("jsonwebtoken");
const userAuth = require("./middleware/userauth");
const authrouter = require("./roots/auth");
const userrouter = require("./roots/ram");
require('dotenv').config();
const redisclient = require("./config/redis");
const rateLimiter = require("./middleware/ratelimiter");

app.use(express.json());
app.use(cookieparser());

app.use(rateLimiter); // here if the user hits the more requests than his limits then this will reject the user from ths line only, it won't allow
// to go to below code. Here the database calling will take more time, so before calling the database we will first check it's request's limit by the
// usage of this ratelimiter.

// Here whenever we make a request to the server for example if we made a request as -  "app.get("/user")", then it will first go to the authrouter
// becoz it is written first, it will check in the authrouter , if nothing is matched then it will go to the userrouter and then it will check in 
// that completely, So this will take some time. So to reduce this time, we will write "/auth" inplace of "/" in the authrouter and "/user" in place
// of the "/" in the userrouter. So by this we can reduce the time of the server to check the routes. 

app.use("/auth", authrouter); // Here this will take us into the auth.js file.
{/* Here we will write this "app.post("/register",async (req,res)=>{}" and "app.post("/login", async(req,res)=>{}" code in the auth.js file becoz
    we are using the express routing. i.e here we are creating the route for the same type of api's like auth.js for "/register" & "/login". By
    this we can easily manage the code and also we will not have to write the same code again and again.

app.post("/register",async (req,res)=>{
    try{ 

        {/**
        // Api level validation.
        const mandatoryfield = ["firstname","emailId","age"];
        const isallowed = mandatoryfield.every((k)=> Object.keys(req.body).includes(k)); // here we are doing the Api level validation, here it
        // is checking like - first it will check for the every element present in the mandatoryfield array , i.e the req.body object contains 
        // the element of mandatoryfield or not, if anyone of the elements of mandatoryfield is missing then it will return false, otherwise it
        // will return true. Here we will prefer the api level validation only becoz if we do the validation at the schema level or below the
        // await user.create(req.body); then the server will call the database before the validation and after the validation, this will become
        // the overhead for the server, so to avoid this we will do the api level validation and above the  "await user.create(req.body);" so 
        // that the uneccessary database call won't be made. Here if the req.body doesnot contain the mandatoryfield then it allow us to execute
        // the " await user.create(req.body); " line, so that the server will not call the database , by this the uneccessary database calls will
        // be avoided and the server will work efficiently. This is the reason why we use the Api level validation rather than the schema level
        // validation. Here to look our code neat and clean we will write this Api validation code in the new file by wrapping it in the function.
        if(!isallowed)
            throw new Error("fields missing");
        
        
        validateuser(req.body); // here we are calling the function which is present in the validate.js file and we are passing the params as 
        // req.body to it, and if any error occurs in that function that error will be catched in the catch block of the function (i.e catch(err));
        // and the code present below the "validateuser(req.body);" will not be executed and we will jump to the catch block.

        req.body.password = await bcrypt.hash(req.body.password,10); // here we are generating the hashcode of password and we are storing it in 
        // the req.body.password, so that it will be stored in the database. 
        
        await user.create(req.body); 
        res.send("successfully registered");
    }
    catch(err){
        res.status(500).send("error"+err.message);
    }
})

app.post("/login", async(req,res)=>{
    try{
        // const people = await user.findById(req.body._id); // here the information present with this _id will be fetched from the database. Here 
        // also we will find the user by emailId of the user not by the  object_id (i.e _id) , becoz user will not know about the _id:687a47a38f55de61c0cf9860 
        // (i.e object_id). So here we will use the emailId entered by the user becoz it is the unique field.

        const people = await user.findone({emailId:req.body.emailId}); // Here by using this we will find the user information. The format of 
        // user.findone({}); is this. Here this people is a object which contains the information of the user like - firstname, lastname, age,
        // emailId, password, etc... So here we can access these all information by using the people as people.firstname etc... And by using this
        // people we can also call the methods(functions) written in userschema. Here we will create the jwt token inside this methods, the benefit
        // of this creating the jwt token in methods is we can call the method anywhere we want.


        //if(!(req.body.eamilId===people.emailId)) // here we create the method in userschema for this verification .
            //throw new Error("Invalid credentials");

        const isallowed = people.verifypassword(req.body.password);

        if(!isallowed)
            throw new Error("Invalid credentials"); // here we put the error message as "Invalid credentials" for the both email and password
        // check rather than putting the different messages like "email is not valid" or "password is not valid" because the hacker will contains
        // multiple number of emails and passwords, so if he know the only password is wrong or only email is wrong then he will try to login
        // with the different combinations of emails and passwords ,, but if he gets the "Invalid credentials" as the error in both cases, then
        // he can't know about the which one is wrong, so this is the reason why we put the same error message "Invalid credentials" for both.

        const token = people.getJWT(); // here we will call the function present in the methods(in userschema).
        //const token = jwt.sign({_id:people._id, emailId:people.emailId},"Rohit@123987$",{expiresIn:100}); // here we are generating the token. "{_id:people._id, emailId:people.emailId}"
        // is the playload and the "Rohit@123987$" is the secret key which is used in the digital signature. Here header part will be automatically
        // included in this. Here we will put the expiry for the token, so that token will be expired after the certain time and after this the user
        // has to login again. {expiresIn:100} means the token will be expired after 100 seconds. 60 (i.e 60 means 60 seconds), "2 days", "10h", "7d". 
        // A numeric value is interpreted as a seconds count. If you use a string be sure you provide the time units (days, hours, etc), otherwise milliseconds 
        // unit is used by default ("120" is equal to "120ms"). And here if we don't give the {expiresIn:100}, then the token will not expires until we logout.
        // Here this secret key ("Rohit@123987$") will not be stored in the database, it will be present in the server only, and we will write the
        // secret key along with the code.

        res.cookie("token",token);
        // res.cookie("token","djsankdnneejdk"); // here we will send token in the form of cookie, and "token" is the key & "djsankdnneejdk" is it's value.
        // and here when we login into website, the jwt token will be stored in the cookies of the browser on when we are on frontend, and the browser 
        // will handle the cookies automatically, we didn't need to handle the cookies manually. Once the token is stored in the cookies, then further
        // when we send the any request or we run the app.get(), etc... the cookies will be sent along with the request automatically.
        res.send("login successfully"); 
    }
    catch(err){

    }
})
*/}


app.use("/user", userrouter); // Here this will take us into the user.js file.
{/* Here we will create a route for the all "/user" in the user.js
app.get("/user",userAuth, async (req,res)=>{ // here first "userAuth" code will be run after it runs succesfully then only it will enter into this block.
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
 
        //const result = await user.findById(req.params.id); // this is used to get the information of particular id person. 
        res.send(req.result); // here this result is came in another page, and we added the result in req.result in the userauth.js file.
    }
    catch(err){
        res.send("error"+err.message);
    }
})


app.delete("/user/:id",userAuth, async (req,res)=>{
    try{ 
       await user.findByIdAndDelete(req.params.id); // this is used to delete the information of particular id person. 
       res.send("deleted successfully");
    }
    catch(err){
        res.send("error"+err.message);
    }
})


app.patch("/user",userAuth, async (req,res)=>{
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
*/}


const Intializeconnection = async ()=>{
    try{
        {/** 
        await redisclient.connect();
        console.log("connected to reddis"); // here till the redis database is not connected , the mongoDB connection won't be started, so this 
        // will take more time, so we can use the "await promise.all([redisclient(),main()])" in this both the connections will be started parallel.
        // By this we can save our time and even if one of the connection is failed , then it will throw an error.

        await main();
        console.log("connected to DB");
        */}

        await promise.all([redisclient(),main()]);
        console.log("connected to DB");

        app.listen(process.env.PORT, ()=>{ // here also we won't want to show our port number, so we stored it in the .env file.
        console.log("listening at port 3000");
    })
    }
    catch(err){
        console.log("error: "+err);
    }
};




{/** =
main()
.then(async ()=>{

    console.log("connected to DB")
    app.listen(process.env.PORT, ()=>{ // here also we won't want to show our port number, so we stored it in the .env file.
       console.log("listening at port 3000");
    })

})
.catch((err) => console.log(err));
*/}
