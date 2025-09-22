// Creating the server:

const http = require('http');

const server = http.createServer((req, res)=>{ 
 // below if-else code is used for creating the routing
    if(req.url==="/"){
        res.end("Hello!!!"); 
    }
    else if(req.url==="/contact"){
        res.end("contact us at office");
    }
    else if(req.url==="/about"){
        res.end("About");
    }
    else{
        res.end("error: page not found");
    }
});

server.listen(4000, ()=>{ // here we are creating the server at port number 4000. here we can host this server using Node js by entering the
    // following command in the terminal as "Node second.js" and the link of this server will become as "http://Localhost:4000"
    console.log("i am listening on port 4000");
})

// here client and server can be present in the same place also, for example if javascript file asks for other file present in the system, then
// the OS will fulfill that request. Here the javascript file became the client and the Os became the server.