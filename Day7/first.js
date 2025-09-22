{/**
    json and js object are completely different things. json is a string, i.e json is a text based format of the js object. js object means the object 
    present in javascript. here frontend will present in Html, css and js only for any site but the backend can be present in any language like
    python, java, C++ etc... So if the data from the frontend comes in the form of js object then other languages can't understand it. So we need
    to convert it into the json (text based format) becoz string can be understand by any language and we can send this string easily with the help of physical layer.
    the work of physical layer is to convert the data into bits(0/1), so we can convert the string into bits easily instead of object becoz object contains more 
    propeties and functionalities and it is not easy to convert all this into bits. And when this string comes to the backend then it should be converted into the 
    js object or any other language object so that the backend understands it. This will be done by the json parser ("express.json()"). And here while converting
    the string into object, many times it will convert the number as string only becoz it is came in string format and the parser doesn't know whether it is the 
    string or number. So as the string only it will be considered. Different languages have different parser's and for javascript it is "express.json()".

    So we use json.stringify() function to convert the js object into the json format. here in json, we cannnot put a comma in last line and as a json we can also 
    send the array, number, string, null, object i.e we can send the array, number, string, null, object as key:value pairs inside curly braces {} in json format, 
    but we cannot send the function and undefined in json format. JSON(javascript object notation) is a text-based data exchange format, it is a collection of 
    key-value pairs where the key must be a string type, and the value can be Number, string, object, boolean, array, null. In the json format
    the key must be enclosed in double quotes and two key-value pairs must be separated with comma and key & value must be separated with colon (:)
    and comments "//" are not allowed in the json format. Valid json data can be present in the two different formats, they are - 1) A collection
    of key-value pairs enclosed by a pair of curly braces {...}, 2) a collection of ordered list of key-value pairs enclosed by square brackets [...]
    and separated by comma.
    **/}

const express = require("express"); 
const app = express();

app.use(express.json()); // here we are using the json parser to convert the string into the js object. if this is not done then the data recieved from the frontend
// will be displayed as undefined in the terminal.


app.use("/user",(req,res)=>{ // the Get method is deafult, so if we write like this without specifying the Get or post, then it will consider it as Get method only.
    res.send({"name":"rohit","age":20,"mon":30});
})

app.get("/user",(req,res)=>{ // used to get the data from the server. here this "req" will contains extra information like- method, header section, data etc...
    // Based on this information only, the postman will decide what to do, i.e if multiple methods are present with same methods and names, then with
    // the help this extra information present in the "req" of every method, the postman will identify and call the correct method.
    res.send("name");
})

app.post("/user",(req,res)=>{ // used to update the data in the server
    res.send("rohit");
})


app.listen(4000, ()=>{
    console.log("list"); 
})
