
const express = require("express"); 
const app = express();
app.use(express.json()); // this is also known as middleware only

// here we can also pack this route handlers in array also like - app.use(route, [route handler,route handler,route handler]). And here we can
// also pack only few route handlers in array and we can leave remaining route handlers as it is like - [route handler,route handler],route handler
// And we can also write the separate app.use() for each route handler also. Here the last route handler is known as the request handler or route
// handler. And the route handlers present in between the first route handler and last route handler are known as the middleware functions. This
// middleware term is given by developers only, it is not a official term came from express. 

{/** here the log should be maintained for every method (get, post, put, delete). Here log means information about that request like- at what
    time that request came, type of request, url of request, etc... maintaining the log is the most important becoz if the server crashes then
    we will know will url did this thing, our debuging will become easy. The middleware is also used to save the logs and it is also helps
    in authentication and authorisation, this will be done as if the same code is repeating in all get, post, put, delete methods then we can
    write that code in middleware (ex: app.use()) and we will call the remaining functions by using next() in app.use(), by this the code will be
    executed in app.use() and then the requests will be run. By this the size of code also reduced. If there is repeated code in all routes, then
    give that code to middleware , this middleware will execute that code and then request will be run. Like this we will save the logs in middleware.
    Here we use app.use() as middleware to store logs because app.use() will accept all types of requests (get, post, put, delete) so that the
    logs can be accessed by all types of requests.
**/}

app.use("/user", (req,res,next)=>{
    // res.send("Hello");  here we can send only one response (i.e res.send()) , we cannot send the response multiple times becoz the tcp connection
    // allow us to send only one response until and unless client sends another request. For every single response the tcp connection will be
    // closed and created again for the next request. These multiple requests can be sent using the websocket.
    console.log("first");
   // res.send("Hello");
    next(); // this next() means we are calling the next function.
    console.log("sixth")
},  // here we can also add the multiple callback function's like this and here we need to use the next() to continue the execution to all callback's
(req,res)=>{// but here only one "res.send()" only works from multiple callback functions.
    // res.send("second");
    console.log("second");
    next(); // here if we won't use next() then the execution will be stopped here only, the next route handler won't be executed.
    console.log("fifth")
}, // here these functions are known as route handlers.
(req,res)=>{
    console.log("third")
    res.send("third");
    console.log("fourth");
})

{/** here the code execution of above route handles will be - first it will enter into the app.use, and then it will execute  console.log("first"); 
    after this it will execute the next(); and it will wait until the next function executed completely , after that function executes completely
    it will execute the console.log("sixth"); so before console.log("sixth"), the next function will run. In this manner all the functions will
    be executed. So the output is - first, second, third, fourth, fifth, sixth. This is the order of execution of route handlers. Here the
    code below the next() won't work until the below function (second route handle) completes its execution.*/}

app.use("/user", (req,res)=>{
    console.log("a")
    next(); // here this next() will go to the next route hhandler or next function based on the route (i.e "/user"), if the route doesn't matches
    // then it won't goto next route handler and it will give error.
})

app.get("/user", (req,res)=>{
    console.log("a")
})


app.listen(3000, ()=>{
    console.log("list"); 
})
