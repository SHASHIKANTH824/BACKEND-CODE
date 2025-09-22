const { kMaxLength } = require('buffer');
const mongoose = require('mongoose');
const {Schema} = mongoose;
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
 
const userschema = new Schema({ // doing minlength and maxlength, required: true,etc.. on the schema is called schema level validation and 
    // Doing all this works on the app.patch or app.put like operation is called API level validation. 
    firstname:{
        type:String,
        required: true, //here we use required: true , if user doesn't enter this field, then it will give error as fill this field.
        minLength:3, // hare minlength and maxlength is used to fix the length of the firstname.
        maxLength:20,
    },
    lastname:{
        type:String
    },
    age:{
        type:Number,
        min: 14, // here we use min & max, to set the range of age, if user enter age lessthan 14 and morethan 70, then it will give error.
        max: 70,
        required:true,
    },
    gender:{
        type:String,
        // enum:["male","female","others"], // here user can enter male, female and others only, if it enters any other string then it will give error.
        validate(value){ // it is called validate function and we can use it istead of enum:["male","female","others"], but when we use this
            // we have to say in app.patch or app.put function that we want to validate this field by adding "{runValidators:true}" as the third
            // option (like- _id,update,{runValidators:true} ) in " await user.findByIdAndUpdate(_id,update); " 
            if(!["male","female","others"].includes(value))
                throw new Error("invalid gender");
        }
    },
    emailId:{
        type:String,
        required: true,
        unique:true, // here this unique:true, will takes the input as eamil if the database doesn't have the eamil with same name, if eamil exists
        // with same name, then it will give error.
        trim: true,  // here the extra spaces are removed from the emailId.
        lowercase: true, // the entered emailId will be automatically converted into lowercase and stored in database.
        immutable: true, // if the user is created once then he can't change or update the emailId.
    },
    password:{
        type:Number
    },
    photo:{
        type:String,
        default:"this is the default photo" // If the user doesn''t send the photo, then it will consider the default photo.
    }
}, {timestamps:true} ) // Here the {timestamps:true} is used to store the time of a particular user when the user is created and updated, how many
// times the user is updated and how many times user is deleted , and in last one week how many creations are done, like this all the information 
// will be stored in database using this option. And in database for every document it will come like - createdAt: and updatedAt: after using the
// {timestamps:true}.

userschema.methods.getJWT = function(){ // here getJWT is the name of the function we created.
    jwt.sign({_id:this._id, emailId:this.emailId},process.env.SECRET_KEY,{expiresIn:100}); // here we will create the jwt token. And we will use "this"
    // to point to the people becoz this function is called by "const token = people.getJWT();". Here we didn't created the arrow function (=>) 
    // becoz in arrow function "this" keyword will have different meaning.
}

userschema.methods.verifypassword = async function(userpassword) { // here we created the function which is used for verification.
    const ans = await bcrypt.compare(userpassword, this.userpassword);
    return ans;
}

{/** 
    static function: 
    In JavaScript, particularly when working with Mongoose for Node.js, a "static function" within a user schema refers to a method that belongs 
    to the UserModel (the Mongoose model itself) rather than to an individual instance of a user document. These methods are defined directly on 
    the schema's statics property.

    ex: userSchema.statics.findByEmail = function(email) {
                   return this.findOne({ email: email });
        };
 */}

const user = mongoose.model("user",userschema); 

module.exports = user;