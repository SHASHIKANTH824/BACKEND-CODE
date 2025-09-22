
const express = require("express"); 
const app = express();
app.use(express.json());

const book = [
    {id:1, name:"Ram", author:"mahesh"},
    {id:2, name:"Ramu", author:"ramesh"},
    {id:3, name:"Ramayaa", author:"suresh"},
    {id:4, name:"Ramendar", author:"rajesh"},
    {id:5, name:"Ramesh", author:"kahesh"},
]


{/**
    here we can also filter out the things in get request also like- "localhost:3000/book?author=mahesh" and here this "?author=mahesh" part
    is known as the query. here this type of informatioon should be asked in the get request only, requesting from body will not be a good practice.
    we will use body only for the post, put and patch. and we use params for the get request incase of delete and queries. becoz we will do 
    operations like post, put and patch on sensitive information like password, email, phne number etc.. so thats why we will send it through
    body to secure the information. And the information present in url is not sensitive and it will be in the form of string only.
**/}

app.get("/book", (req,res)=>{
    const books = book.find(info=> info.author === req.query.author);
    res.send(books);
})

app.get("/book/:id", (req,res)=>{ // this method is used to get the information of a particular book
    const id = parseInt(req.params.id); // here we converted id which we entered in link as "localhost:3000/book/id" into integer becoz 
    // it is comming in string format as json format.
    const result = book.find(info=> info.id===id);
    res.send(result);
})

app.post("/book", (req,res)=>{
    book.push(req.body);
    res.send("data saved successfully"); // here we use this method to send the msg to the user in reply to their actions.
})


app.patch("/book", (req,res)=>{
    console.log(req.body);

    const result1 = book.find(info=> info.id===req.body.id);

    if(req.body.author)
    result1.author=req.body.author;

    if(req.body.name)
    result1.name=req.body.name;

    res.send("Patch updated"); // here we use this app.patch() to update the minor data and put is also used to update the major data. But we can do 
    // major update using patch and minor update using put, it is our wish. But everyone use put for major and patch for minor update.
})

app.put("/book", (req,res)=>{
    console.log(req.body);

    const result1 = book.find(info=> info.id===req.body.id);

    result1.author=req.body.author;
    result1.name=req.body.name;
    res.send("changes updated successfully"); 
})

app.delete("/book/:id", (req,res)=>{
    const id = parseInt(req.params.id);
    const index = book.findIndex(info=> info.id===id);

    book.splice(index,1);
    res.send("successfully deleted");

})

app.listen(3000, ()=>{
    console.log("list"); 
})

{/** 
    Here the "app.use" will accept any method like get,post,put,delete etc... In app.use if "/book" from "/book/:id" is matched with "/book" 
    then it won't go to the next line and check for "/book/:id" it will search this ":/id" in the "/book", it will think as the "/:id" is 
    present inside the "/book" but whereas the "app.get" method will go to the next line if "/book/:id" is matched with "/book", it won't 
    search inside the "/book", it will search for exact matching as "/book/:id" with "/book/:id" . the app.get, app.post, app.put, app.delete
    all this will follow the same rule to search the matching url as said above, but app.use will follow different method.

    And here whem we post the data from postman it will send the data in jaon format and it will added to the book array, but in our .js file
    it won't be visible because that is stored in the RAM and after we close the server , all the data we post from postman will be lost because
    the RAM will be cleared when we close the server. So this is the reason why they are not visible in our files. And we use the database to 
    store this type of data only.
    **/}
