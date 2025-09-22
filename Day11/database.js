// const url = "mongodb+srv://shashikanth09969:DUKKU@cluster0.7xgankn.mongodb.net/";  here with the help of this string we can connect to the cluster.
// here we will paste this code in mongoDB compass also becoz to connect to the cluster we created. The mongoDB compass is a GUI tool to connect to 
// the cluster. this mongoDB cluster will show us how our cluster (database) will looks like. Here in mongoDB compass we created the cluster named 
// CoddingAdda in this cluster we created the database named CoderArmy and in this database we created the collection named User.
// cluster --> database --> collection --> document --> field


// Format of 
const { MongoClient } = require('mongodb'); // here "mongoclient" is a class which is used to connect to the cluster.
// or as an es module:
// import { MongoClient } from 'mongodb'

// Connection URL
const url = "mongodb+srv://shashikanth09969:DUKKU@cluster0.7xgankn.mongodb.net/";
const client = new MongoClient(url); // here "new MongoClient(url);" will return the object and we are passing the "URL" in the mongoclient class.

// Database Name
const dbName = 'CoderArmy'; // here give the name of our database.

async function main() {
  // Use connect method to connect to the server
  await client.connect(); // here by using the "client.connect();" we are connecting the backend and server. this connection is asynchronous becoz
  // it will take some time, i.e backend and server will take some time to connect, So this is the reason why we are using "await" keyword here.
  // here we coonected only with the cluster, not to the database.
  console.log('Connected successfully to server');
  const db = client.db(dbName); // here this is used to connect with the database. here also there is connecting but we didn't used "await" keyword
  // here becoz here it won't do network call , i.e it won't check whether the database exists or not. Same thing will happen with the collection.
  const collection = db.collection('User'); // here we have to give the name of our documents. this is used to connect with the collections.

  // the following code examples can be pasted here...

  //const findResult = await collection.find({}).toArray(); // here we are finding the complete data present in collections and we are converting 
  // data to the array. here whenever we write this code of " await collection.find({}).toArray(); " then only the checking process for the 
  // existence of database and collection will be done, i.e it will check whether the database and collection exist or not after writing this 
  //  "await collection.find({}).toArray();" only. And here the "collection.find({})" will not make the network call, the network call (bringing
  // the data from the backend) will be made by the " .toArray(); ". And the "collection.find({})" is known as the cursor object. Here the 
  // " .toArray(); " will make the network call and reads the data one by one and adds this data into the array and give it to our system. But 
  // this is the heavy operation becoz this will add the complete data into tha array and bring to the system, so if the data size is in gb, then
  // then our system will be hanged. So to avoind this problem we introduced the cursor here. The cursor object ("collection.find({})") will points
  // to the every document in the collection. By using the "for loop" Here the cursor will help us to bring the document one by one from the collection 
  // to the system and it will perform the operations, here the complete data will not be brought to the system at a time. 
  //const findResult = collection.find({}); // here we are using the for loop to bring the data fromm the collection one by one separately.
  //for await (const obj of findResult) // here bringing the data is time taking process, so that's why we used await keyword here. So here we will
  // bring the data one by one, so the memory requireent will be very less and the system will work fastly. And after completing the operations on
  // the data we will remove it and we will bring the new data from the collection. In this case "for await (const obj of findResult)" is making the
  // network call and bringing the data from the collection one by one. " .toArray(); " this will bring the complete data at a time, so here the 
  // memory requirement will be high but incase of forloop the memory requirement is very less becoz it will bring the data one after the other.
  //console.log(obj);
  //console.log('Found documents =>', findResult);

  const insertResult1 = await collection.insertOne({name:"soveer", age:40}); // by using this we can insert the data into the collection. here we 
  // insert only one document.
  console.log('Inserted documents =>', insertResult1);


  const insertResult = await collection.insertMany([{ a: 1 }, { a: 2 }, { a: 3 }]); // here this is used to insert the many documents at a time 
  // into the collections. 
  console.log('Inserted documents =>', insertResult);


  const filteredDocs = await collection.find({ a: 3 }).toArray(); // here by using this we can filter out the data from the collection.
  console.log('Found documents filtered by { a: 3 } =>', filteredDocs);
 
  return 'done.';
}

main()
  .then(console.log) // here if the function runs successfully then it will print "done" in the console.
  .catch(console.error) // Here if the function gives any error then it will print the error in the console.
  .finally(() => client.close()); // Here after completing the function execution, then this close the connection with the server.

