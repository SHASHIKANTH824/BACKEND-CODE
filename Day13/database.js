const mongoose = require('mongoose');
// const {Schema} = mongoose;


async function main() {
  //await mongoose.connect('mongodb+srv://shashikanth09969:DUKKU@cluster0.7xgankn.mongodb.net/Instagram'); // here this won't be pushed into github,
  // because it is very sensitive and shoud be exposed to public, so we will create an environmental variable for this like- " .env " file and we
  // will store the secret key, database url, etc... in this .env file in the form key:value pairs.
  await mongoose.connect(process.env.DB_CONNECT); 
}


module.exports = main;