// getting-started.js
const mongoose = require('mongoose');
// const {Schema} = mongoose;


async function main() {
  await mongoose.connect('mongodb+srv://shashikanth09969:DUKKU@cluster0.7xgankn.mongodb.net/Bookstore');

  {/**
  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
  // Here from this link also we can create the database, for this we have to enter the name of the database we want to create at last to the 
  // connection link (mongodb+srv://shashikanth09969:DUKKU@cluster0.7xgankn.mongodb.net/). for example, if we want to create the database with
  // name "Bookstore", then we have to write this name at last to the connection link - 
  //  "mongodb+srv://shashikanth09969:DUKKU@cluster0.7xgankn.mongodb.net/Bookstore" here the database with name "Bookstore" will be automatically
  // created in the cluster.

  // code likna shuru karenge yahi se:
  const userschema = new Schema({ // here there is no need that user should send these four fields compulsorily, user can send any field also 
    // that should be present in this schema.
    name:String,
    age:Number,
    city:String,
    gender:String
  })

  // model creation means creating the collection( or table ko create karna)
  const user = mongoose.model("user",userschema); // here we created the collection with name "user" and this collection contains only the fields 
  // present in the userschema. Here we can also say that user is a class and we will create the instances of the class (objects) like we created
  // user1 . Here the mongoose will automatically convert the collection name into lowercase and and adds "s" to the end of the collection name.
  // So here our collection name willl be "users" not "user" at backend.

  const user1 = new user({name:"Rohit",age:20,city:"Dwaraka",gender:"Male"}); // this is the document or object of the collection "User".
  await user1.save(); // here we are saving the document in the database.

  await user.create({name:"Mohit",age:20,city:"Dwaraka",gender:"Male"}) // This is the another way to create the document. here it saves 
  // automatically.

  await user.insertMany([{name:"sahit",age:22},{name:"Rohit",city:"Naraka"}]) 
   The above method is used to insert multiple documents at a time. here it saves automatically. 
    here the given below will be created in the "collection" and mongoose will automatically creates the ObjectId('') and __V. This _V means
    the version of the document . This version will be incremented every time we update the document.
   _id: objectId('687d06bbf8ca789b6d52404a')
   name: "Rohit"
   age: 20
   city: "Dwaraka"
   gender: "Male"
   __v: 0



  const ans = await user.find({}); // here we are finding all the documents present in the collection. 
  console.log(ans);

  const ans1 = await user.find({name:"Rohit"}) // here we are finding the document with particular field.
  console.log(ans1);

  **/}

}


module.exports = main;