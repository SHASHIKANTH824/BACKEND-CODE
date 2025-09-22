
const express = require("express"); 
const app = express();
const {Auth} = require("./middleware/auth");
const { error } = require("console");
app.use(express.json());

{/**Authentication verifies who someone is, while authorization determines what they are allowed to do. Authentication is the process of 
    proving your identity, like logging in with a username and password. Authorization then grants or denies access to specific resources 
    based on that verified identity, like allowing access to certain files or features.  */}

const Foodmenu = [
  { id: 1, food: "Chowmein", price: 200, category: "veg" },
  { id: 2, food: "Chicken Biryani", price: 250, category: "non-veg" },
  { id: 3, food: "Paneer Butter Masala", price: 220, category: "veg" },
  { id: 4, food: "Mutton Curry", price: 300, category: "non-veg" },
  { id: 5, food: "Veg Pulao", price: 180, category: "veg" },
  { id: 6, food: "Fish Fry", price: 270, category: "non-veg" },
  { id: 7, food: "Masala Dosa", price: 150, category: "veg" },
  { id: 8, food: "Egg Curry", price: 190, category: "non-veg" },
  { id: 9, food: "Palak Paneer", price: 210, category: "veg" },
  { id: 10, food: "Chicken Tikka", price: 260, category: "non-veg" },
  { id: 11, food: "Rajma Chawal", price: 160, category: "veg" },
  { id: 12, food: "Prawn Masala", price: 320, category: "non-veg" },
  { id: 13, food: "Aloo Paratha", price: 100, category: "veg" },
  { id: 14, food: "Beef Steak", price: 350, category: "non-veg" },
  { id: 15, food: "Chana Masala", price: 140, category: "veg" },
  { id: 16, food: "Grilled Chicken", price: 280, category: "non-veg" },
  { id: 17, food: "Mix Veg", price: 170, category: "veg" },
  { id: 18, food: "Chicken 65", price: 230, category: "non-veg" },
  { id: 19, food: "Kadai Paneer", price: 200, category: "veg" },
  { id: 20, food: "Lamb Korma", price: 330, category: "non-veg" }
]

const Addtocart = []; // when the user adds item to its cart, then it will be stored in this Addtocart array.

app.post("/user/:id", (req,res)=>{

        const id = parseInt(req.params.id);
        const fooditem = Foodmenu.find(info => info.id === id);

        if(fooditem){
            Addtocart.push(fooditem);
            res.status(200).send("Items added successfully");
        }
        else{
            res.send("out of stack")
        }
})

app.delete("/user/:id", (req,res)=>{

        const id = parseInt(req.params.id);
        const index = Addtocart.findIndex(info => info.id === id);

        if(index!=-1){
            Addtocart.splice(index,1);
            res.send("Items removed successfully");
        }
        else{
            res.send("item is not present in cart")
        }
})

app.get("/user", (Req,res)=>{
    if(Addtocart.length==0)
        res.send("cart is empty");
    else
    res.send(Addtocart);
})

app.get("/dummy", (req,res)=>{
    JSON.parse('{"name":"rohit","age":30}') //here this JSON.parse() will convert the string of json format into actuatl js object. Here the
    // difference between the JSON.parse() and express.json() is the  JSON.parse() will convert the string already present into the js object,
    // it can't handle the stream (data comming in bits 0/1) of string format, but express.json() will handle this stream. And there are many 
    // benefits of using express.json() over JSON.parse().

    try{ // this try & catch are used to handle the errors.
    throw new Error('broken') // here database will give error in this format.
    res.send("hello coder");
    }
    catch(err){
        res.send("some error occured"+err); // the msg send by database (here it is broken) will be added inplace of "err"
    }
})


app.get("/food", (req,res)=>{ // here anyone accessing this route will get all the food items.
    res.send(Foodmenu); 
})

// app.use("/admin", Auth) // here we can also write the Auth in patch,post,delete requests also separately instead of writing the app.use("/admin", Auth)
   {/**
    // here we can create the new file and write all this authentication code in that file and we will export that file, by this our code looks neat and clean.

    // here this code is repeating in post,patcg and delete, so we will put this authentication code in middleware.
    // Add item into food menu
    // here authentication karna padega ki ye admin hi hai ki dosra hai
    const token = "abcd"
    const access = token === "abcd" ? 1:0; // Dummy code for authentication.

    if(!access){
        res.status(403).send("No permission");
    }
    else{
        next();
    }
      */}


app.post("/admin",Auth, (req,res)=>{
     {/** here this code is repeating in post,patcg and delete, so we will put this authentication code in middleware.
    // Add item into food menu
    // here authentication karna padega ki ye admin hi hai ki dosra hai
    const token = "abcd"
    const access = token === "abcd" ? 1:0; // Dummy code for authentication.
     */}

        Foodmenu.push(req.body);
        res.status(201).send("Items addded") // here this 201 is status code.

})


app.patch("/admin",Auth, (req,res)=>{
    {/** here this code is repeating in post,patcg and delete, so we will put this authentication code in middleware.
    // Add item into food menu
    // here authentication karna padega ki ye admin hi hai ki dosra hai
    const token = "abcd"
    const access = token === "abcd" ? 1:0; // Dummy code for authentication.
     */}


        const id = parseInt(req.body.id);
        const fooddata = Foodmenu.find(info => info.id === id);

        if(fooddata){

            if(req.body.food)
                fooddata.food=req.body.food

            if(req.body.category)
                fooddata.category=req.body.category

            if(req.body.price)
                fooddata.price=req.body.price

            res.send("Items updated successfully");
        }
        else{
            res.send("Items not exist")
        }
    
})


app.delete("/admin/:id",Auth, (req,res)=>{
    {/** here this code is repeating in post,patcg and delete, so we will put this authentication code in middleware.
    // Add item into food menu
    // here authentication karna padega ki ye admin hi hai ki dosra hai
    const token = "abcd"
    const access = token === "abcd" ? 1:0; // Dummy code for authentication.
    */}

        const id = parseInt(req.params.id);
        const index = Foodmenu.findIndex(info => info.id === id);

        if(index===-1){
            res.send("Items doesn't exist");
        }
        else{
            Foodmenu.splice(index,1);
            res.send("Items deleted")
        }
})

{/** 
    Here when the data is not fetched from the server due to some issues then it has to send the error msg from the server to the user. This
    error msg can be of anything like "Internal server error" or "not found" etc... So the frontend code has to read this msg and it has to 
    do some particular operations like if the error msg is "authentication needed" then the frontend code should take the server into authentication
    page (i.e login page), it should not show the msg came from the server as it is directly to the user. So here the frontend has to read that 
    msg and it should do the operations accordingly. But here the msg can be of anything, everyone won't write the same msg for the "authentication
    needed". This will be solved by using the http status code. Http status code contains numbers and each number will have a particular meaning
    and this status codes will be used universally. Here we can send any msg from the server along with status code. here some status codes will
    be handled by response (res) only for some requests like Get, but for the rest we have to mention it. But it is better to use the status code 
    for every request manually.

    HTTP status codes are three-digit numbers returned by a server to indicate the outcome of a client's request. They are part of the HTTP 
    header and are crucial for understanding whether a request was successful, required further action, or resulted in an error. The codes are 
    categorized into five classes: 1xx (Informational), 2xx (Success), 3xx (Redirection), 4xx (Client Error), and 5xx (Server Error). 
    
    1xx (Informational): These codes indicate that the request was received and the process is continuing. 
    100 Continue: The server has received the initial part of the request and is waiting for the rest.
    101 Switching Protocols: The server is switching protocols as requested by the client.

    2xx (Success): These codes indicate that the request was successfully received, understood, and accepted by the server. 
    200 OK: The request was successful. (like - get,put,patch)
    201 Created: The request was successful, and a new resource was created. (like - post)
    204 No Content: The server successfully processed the request, but there is no content to send back.

    3xx (Redirection): These codes indicate that further action is needed to complete the request, often involving redirection to a different URL. 
    301 Moved Permanently: The requested resource has been permanently moved to a new URL. 
    302 Found: The requested resource has been temporarily moved to a different URL. 
    304 Not Modified: The requested resource has not been modified since the last time it was accessed, and the browser can use its cached version. 

    4xx (Client Error): These codes indicate that there was an error in the client's request, such as a bad syntax or an invalid argument. 
    400 Bad Request: The server could not understand the request due to invalid syntax. 
    401 Unauthorized: The request requires authentication. 
    403 Forbidden: The server understood the request but refuses to authorize it. 
    404 Not Found: The requested resource could not be found on the server. 
    429 Too Many Requests: The client has sent too many requests in a given amount of time. 

    5xx (Server Error): These codes indicate that the server failed to fulfill a valid request due to an error on the server's side. 
    500 Internal Server Error: An unexpected error occurred on the server.
    503 Service Unavailable: The server is currently unable to handle the request, possibly due to maintenance or overload.
     
    **/}

app.listen(3000, ()=>{
    console.log("list"); 
})



