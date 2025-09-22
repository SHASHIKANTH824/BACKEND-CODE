 const Auth = (req,res,next)=>{
    // here this code is repeating in post,patch and delete, so we will put this authentication code in middleware.
    // Add item into food menu
    // here authentication karna padega ki ye admin hi hai ki dosra hai
    const token = "abcd"
    const access = token === "abcd" ? 1:0; // Dummy code for authentication.

    if(!access)
        res.status(403).send("No permission");
    
    next();
     
}

module.exports = {
    Auth,
}