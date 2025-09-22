// Neat way of writing the mongoDB and mongoose code

const express = require("express");
const app = express();
const main = require("./database");
const user = require("./models/user");

app.use(express.json());

app.get("/info",async (req,res)=>{
    const ans = await user.find({});  // used to get all the data from the database
    res.send(ans);
})

app.post("/info",async (req,res)=>{
    try{ // here whenever we do network call, write that code in the try-catch block.
    const ans = new user(req.body); // used to store the data came from frontend in database
    await ans.save();
    res.send("succefully updated");
    }
    catch(err){
        res.status(500).send(err);
    }
})

app.delete("/info",async (req,res)=>{
    await user.deleteOne({name:"Rohit"}); // we use this to delete the particular feild in document in collection.
    res.send("Deleted");
})

app.put("/info",async (req,res)=>{
    const ans = await user.updateOne({name:"Mohit"},{age:40,city:"Rampur"});  // used to update the particular field. And by seeing {name:"Mohit"} it will 
    // confirm the document which we want to update and by seeing the {age:40,city:"Rampur"} it will update the data we given.
    res.send("succefully updated");
})

main()
.then(async ()=>{

    console.log("connected to DB")
    app.listen(3000, ()=>{
       console.log("listening at port 3000");
    })

})
.catch((err) => console.log(err));

