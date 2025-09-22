
function validateuser(data){
const mandatoryfield = ["firstname","emailId","age"];
const isallowed = mandatoryfield.every((k)=> Object.keys(data).includes(k));

if(!isallowed)
    throw new Error("fields missing");

if(!validator.isEmail(data.emailId)) // Here the validator will do all the validation, we need to just write these "if(!validator.isEmail(data.emailId))".
    throw new Error("Invalid Email");

if(!validator.isStrongPassword(data.password)) // these "validator.isStrongPassword() & validator.isEmail()" are used to do the validation.
    throw new Error("Weak password");

if(!data.firstname.length >= 3 && data.firstname.length <= 20)
    throw new Error("Name should have atleast 3 characters and atmost 20 characters");
    
}

module.exports = validateuser; // here we are exporting only the function, we will call the function in another file.