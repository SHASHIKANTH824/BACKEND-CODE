{/** 
    MongoDB: 
    It is the application which helps in handling the database. It is a company itself. there are two ways to insall the MongoDB.
    1) we can install the MongoDB drivers in our systems and we will make our device's SSD as the database, but this process is not good becoz
    if the more users are using our site then our device can't handle it. So we always approach the second method.
    2) we will use the external server's on which the MongoDB will perform operations and creates our database. Here if our apps are going to
    used by more users then we will say to MongoDB to use more servers and we will pay the money to MongoDB. Here MongoDB will buy the server
    from databases like AWS, google cloud, Azure and give it for us and we need to pay for it to MongoDB. Here when ever we are creating the 
    cluster we need to make sure that, which area of the world is having more users then we have to select that region only, becoz other region
    (country) users will get the data a little slowly. 
    
    Cluster is the combination of multiple servers. here whenever we creates the cluster, the replica's of original server will be created. this
    original server along with replica's will be called as the cluster and the MongoDB will automatically buy it. Here when we take the free plan
    then in the free plan, we will get the 512MB of free storage data and in this 512MB of storage only the all replicas and original server will
    be stored, and in this free plan we don't get the facility of sharding. To get the facility of sharding we must have to buy the paid plan.
    In paid plan, we will get the mentioned storage for every server but in free plan we will get the mentioned storage for all servers, i.e clusters.


    mongodb+srv://shashikanth09969:DUKKU@cluster0.7xgankn.mongodb.net/ , HERE username is shashikanth09969 and password is DUKKU.

    In SQL database , we call the data as tables and in noSQL (mongoDB) we call the data as collection. And in collections, we will store the 
    documents and each line in document is called it as fields. In SQL databases, multiple tables will be there and in the mongoDB database,
    multiple collections will be there. And in this tables all rows and columns should have same data, i.e the data type of all columns should
    be same,i.e we can enter only the specific data only. But in the mongoDB (noSQL) databases, we can enter the data of any type in any field,
    i.e all documents will have different data and in each document, each field will have different data and we can create infinite number of 
    fields in a single document.

    The official MongoDB Node.js driver allows Node.js applications to connect to MongoDB and work with data. The driver features an asynchronous 
    API which allows you to interact with MongoDB using Promises or via traditional callbacks, i.e the mongoDB drivers are used to connect the
    mongoDB with the database

    {
  "_id": {
    "$oid": "687a47a38f55de61c0cf9860"  here the mongoDB compass will create this id automatically for every document.
  },
  "name": "rohit",
  "age": 20,
  "city": "Delhi"
}


here in the link ( const url = "mongodb+srv://shashikanth09969:DUKKU@cluster0.7xgankn.mongodb.net/"; ) through which we connected to the cluster, 
in this link we should make sure that only one "@" symbol should be present, if the @ symbol is present in the password then replace the @ symbol
with the "%40" here 40 is the hexadecimal value of @ symbol, and we use % symbol becoz the compiler will understand that this is the hexadecimal
code of @ symbol while converting the code into machine language. After the single "@" symbol, the remaining will point to the cluster. And here
upto single @ symbol only the the password is considered. Here ascii value of @ is 65.



Mongoose:
Mongoose is an Object Data Modeling (ODM) library for MongoDB and Node.js. It provides a schema-based solution for modeling application data and 
interacting with a MongoDB database in an asynchronous environment. Mongoose is the library of MongoDB.
the user can send anything to the database by frontend for example if the user send the like, share, comment, etc... So here we have to check the
data and we have to seaparate out the data which is required and which unwanted. And in fixing the comment box like user have to send only the 
fixed number of lines of comment only, these all things can be achieved by using the Mongoose. We can also achieve these things using mongoDB,
but we have to write the more and more code, but with mongoose it can be achieved easily and smoothly. Mongoose is the top of mongoDB. Here 
express will talk with mongoose, mongoose will talk with mongoDB, mongoDB will talk with the database. 
The hierarchy is like - Express --> mongoose --> mongoDB --> Database.

**/}