{/**
    
Mongoose:
Mongoose is an Object Data Modeling (ODM) library for MongoDB and Node.js. It provides a schema-based solution for modeling application data and 
interacting with a MongoDB database in an asynchronous environment. Mongoose is the library of MongoDB.
the user can send anything to the database by frontend for example if the user send the like, share, comment, etc... So here we have to check the
data and we have to seaparate out the data which is required and which unwanted. And in fixing the comment box like user have to send only the 
fixed number of lines of comment only, these all things can be achieved by using the Mongoose. We can also achieve these things using mongoDB,
but we have to write the more and more code, but with mongoose it can be achieved easily and smoothly. Mongoose is the top of mongoDB. Here 
express will talk with mongoose, mongoose will talk with mongoDB, mongoDB will talk with the database. 
The hierarchy is like - Express --> mongoose --> mongoDB --> Database.

In MongoDB, a schema defines the structure of your documents within a collection. While MongoDB is schema-flexible by default, meaning documents 
within a collection don't need to share the same fields or data types, you can implement schema validation to enforce structure and data integrity. 
This validation can be done using JSON Schema and can specify allowed data types, value ranges, and other constraints. 

**/}