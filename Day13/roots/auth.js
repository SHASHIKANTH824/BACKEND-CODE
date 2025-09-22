// Here we are using the express routing, i.e we will create a new route for all same API's like "/user" etc.... Here this creation of the route
// for all the common api's is possible becoz of the express routing. Without express routing also we can write the code but the express routing
// makes the code more readable and easy to understand and it will save our time in checking the all api's. By this the team members can work on
// separate files , becoz the all api's are not present in one file. And if we want to create the new feature, then we can write the complete code
// in a new file and we will attach it to the main file . So that the main file will not be effected And the main file will be easy to understand. 

const express = require("express");
const authrouter = express.Router();
const user = require("../models/user");
const bcrypt = require("bcrypt");
const userAuth = require("../middleware/userauth");

authrouter.post("/register",async (req,res)=>{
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
        */}
        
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

authrouter.post("/login", async(req,res)=>{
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

authrouter.get("/register",async (req,res)=>{
    try{
        
       const playload = jwt.verify(req.cookies.token,process.env.SECRET_KEY); // here we will verify the user in this way, and this will return the playload
       // if the token is valid (i.e the user is coorect), or it will throw an error if the token is not valid (i.e the user is not correct), and this 
       // error will be handled in the catch block. 
       console.log(playload); // here this will print the playload and the iat as "iat: 1744044279" , this iat contains the time at which the token
       // was generated, this iat will be embedded in the playload automatically.


       const result = await user.find(); 
       console.log(req.cookies); // here this will give the undefined because the cookies will come in json format, so first we have to parse it in the 
       // js object. For this we will use the cookie parser. So we will install the cookie-parser package by entering "npm i cookie-parser" in the
       // terminal and then we will import it in this file as "const cookieparser = require("cookie-parser");" and we will activate it by writing 
       // "app.use(cookieparser());"
       res.send(result);
    }
    catch(err){
        res.send("error"+err.message);
    }
})

{/** here when the user sends the logout request, then we can logout from that user by deleting the token, this is one method. Another method is
    we can send the invalid token to the user in response. Another method is to expire the cookies, cookies will be cleared and token will be deleted.
    But the problem with these methods are- if the user have the previous token, then he can paste in the cookies and he can access the anything by 
    sending requests, i.e he didn't logged out completely.
    */}
authrouter.post("/logout",userAuth, async(req,res)=>{
    try{
       // res.cookie("token","invalid token");
        //res.cookie("token",null,{expires: new Date(Date.now())}); // this will expire the cookies, i.e the token will be deleted and cookies 
        // will be cleared. i.e here we are sending the null (we can also send the any random string also, but to save memory we send null) 
        // and we are giving the expiry date as the current date, so the cookies will be expired when the user will send logout request. But
        // these are not the secure methods becoz if the user have the previous token , then he can paste that in cookies and he can access everything
        // even after logout also becoz here only the cookies are cleared and token is deleted, but the token is not expired, and it won't expire until
        // it's expiry date is reached. So here to solve this problem we created a block list, and in this block list we will store all the tokens of
        // the users who logged out, And whenever the user will send the request , first we will check if the token is present in the block list or not
        // if it is not present in the block list then we will allow the user to access the things. And here we will store this logged out tokens
        // in the block list until it's expiry date only, once the expiry date is reached then we will remove that token from the block list, by this
        // we will save the space in the block list. And we will create this blocklist in the server only, we won't store it in the database, becoz 
        // if we store it in the database then the database will be called many times, so to avoid this we will create it in the server only. And here
        // there is another problem i.e we have to store this block list in all the replica's of the server becoz each server will have three replica's.
        // So to solve this problem we will use the redis database. This redis database is very fast, i.e if the mongoDB takes 1 millisecond to execute
        // any query then the redis will take only 1 microsecond to execute the same query becoz the mongoDB stores the data in SSD and the redis will
        // store the data in RAM only. This is the reason why redis is so fast. So on redis we won't store the permanent data (i.e the data which should
        // be stored for a long time) , we store only the temporary data (i.e the data which is stored for short time only). Here the redis will also
        // have the secondary memory and it will store the data present in RAM in the SSD as a backup only, so if the server will crash then the data will
        // remain, but this complete SSD data will present in the RAM and it won't call SSD until it's necessary. Redis will scale itself automaticallly
        // in both horizontally and vertically and it is also unknown as the "In_memory (means RAM)". Here we can also put this redis inside our
        // server also but we will get issues in scalability & for both our server and redis uses same RAM this creates problem, so we won't 
        // put the redis inside our server, we will put it in the separate server. And here whenever the page is loaded and that contains the data
        // present in the database, and the user tapped the refresh button multiple times, here the database won't be called multiple times whenever
        // the user tap refresh button, becoz here we will store this loaded data in the redis database and whenever the user will tap the refresh button
        // then the server will bring the data from the redis database, it won't call the database (SSD). But when the user request any new data from
        // database(SSD), then the database is called, until the data will be brought from the redis only. Here as a catch we will use the redis. And 
        // the time for storing the data in the redis will be handled by us only. Here same like the mongoDB only the redis will also work and handle
        // it's replica's and etc... Redis also have the multiple severs and it will also implement the sharding concept.

        // Here we have to store the logged out token in the redis database. In redis database we will store this logged out token in the key:value
        // pair, i.e we have to give the data to the redis in the key:value format becoz to find and retrive (get) the data fastly from the RAM
        // of the redis database, to fetch the data from the redis in o(1) time. Here key should be unique. And the format we use for the token
        // will be like - Key:token:adkskdkskjsjfj and value:"blocked".

        // Here user can send any random string also inplace of token to disturb our api's , to avoid this problem we have to do the authentication
        // of the token before storing it in the redis database. So we will do it using the middleware ("userAuth").
        const {token} = req.cookies;
        const payload = jwt.decode(token); // this will give complete information about token like - iat & exp etc... And this iat will be created
        // by the system automatically, with the help of this iat (token creation time) only the all tokens are looks like different, because the
        // header part and payload part of the all tokens is same but the iat of all the tokens is different.

        await redisclient.set(`token:${token}`,"invalid"); // by this we will send the data to the redis. Here "token:${token}" is the key and 
        // "invalid" is the value. And here we have to give the timeline for the token which we will store in the redis also. So this timeline
        // should be the same as the token's expiry data, i.e after expiry date the token should has to be removed from the redis automatically.
        // For this we will decode the token as - "jwt.decode(token)" this will give the both the creation time and the expiry time as- 
        // iat:1744647627 --> this is the creation time calculated from 1st january 1970 in seconds & exp: 1744649427 --> this is the creation 
        // time calculated from 1st january 1970 in seconds. So we will use exp time to allot to the token in redis.
        //await redisclient.expire(`token:${token}`,1800); // here the token will be deleted after 30 min (1800 sec) from the redis.

        await redisclient.expireAt(`token:${token}`,payload.exp); // Here the token will be deleted after the expiry date from the redis. And here
        // we used "expiryAt" instead of "expire" becoz the "expire" will calculate the time from now, but the "expireAt" will calculate the time from
        // the 1st january 1970 And the "payload.exp" will also contains expiry time from 1st january 1970 in seconds.

        res.send("logout successfuly");
    }
    catch(err){
        res.send("Error: "+err.message);
    }
})


module.exports = authrouter;