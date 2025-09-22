{/**
    we create the server using the "http". the methods present in http are - Get( to get the information from backend to frontend), post( save 
    the information came from frontend), put/patch( to update the smaller information present in backend we use patch and to update the larger 
    information present in backend we use put ), delete(to delete the information present in backend). This Get, patch/put, post, delete methods
    are known as Rest API (Api means application program interface).
    we will do CRUD (create, read, update, delete) operations on the server by requesting from frontend.
    **/}

    const express = require("express"); // we imported the express module


    const app = express();

// below four "/", "/about", "/contact", "/detail" will be the routes of server, i.e the rounting will work there.

//    app.use("/",(req,res)=>{ 

//    here if we do like this "/" then it won't work (routes) properly becoz it will think as the "/about",
//    "/contact", "/detail" are present inside the "/" as nested, so it will search them inside the "/" and it won't find them. so this problem
//    is occuring becoz we write the "/" at the top and first it is finding "/" and try to find others inside the "/", so if we write the "/"
//    at the end of the routes, i.e at last after "/about", "/contact", "/detail", then it will work properly becoz it will directly found the
//    "/about" or "/contact" or "/detail", then it will find "/" after all in the code. and here if we give "/about/home/person", the it will
//    till "/about" is found and then it will think as the "/home/person" is present inside the "/about" and it will return the "/about" page.
//
//    res.send({"name":"rohit","age":20,"mon":30});
// 
//    this will give us the information of name and age in the API format. By this we can also create
//    our own API. Here if we change the name or if we add any new key, then we have to restart the server again by entering the node first.js 
//    in the terminal. so to avoid this problem we use the "Nodemon". nodemon will update the server automatically. so we install it globbaly
//    by entering the command "npm install -g nodemon" in the terminal, here we did it globally becoz we want to use it everywhere. after this
//    we will type "nodemon first.js" rather than "node first.js".
//
//  })

    app.use("/about/:id",(req,res)=>{ // here if we write "/abou?t" inplace of "/about" then the "u" becomes optional, i.e we can write "/abot" or
        // we can write "/about" in the searchbar. And if we write the "/abou+t" then we can add multiple number u like - "abouuuuuuuut". And
        // if we write the "*" like "/abou*t" then we can write any thing after u like - "abouajjadnjwnjsnajnanjAJJKBDt". In all cases, the ending
        // must be done withe the "t" only. And "/about/:id" here ":id" is the params and we can give any number to it, like this we can give 
        // multiple params like - "/about/:id/:user/:name" all will point to same route. Like this we created the Dynamic routing, we can give
        // any number as id and any name as user like: "/about/1/rohit". Like this we will handle the Dynamic parameters. "/:" is making the 
        // params (input) values as dynamic, if we write as "/id" then we have to give id only, and if we write "/:id" then we can give any thing 
        // as id.
        res.send("mahi");
    })

    app.use("/contact",(req,res)=>{
        res.send("rohitt");
    })

    app.use("/detail",(req,res)=>{
        res.send("kohli");
    })

     app.use("/",(req,res)=>{
        res.send({"name":"rohit","age":20,"mon":30});
    })

    app.listen(4000, ()=>{ // 4000 is the port number, so the link becomes "localhost:4000"
        console.log("list"); 
    })
