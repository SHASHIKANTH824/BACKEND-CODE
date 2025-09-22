{/* 
    Node js will run the javascript code with the help of v8 engine. v8 engine is the piece of code which is written in the 
    C++ to understand the javascript code and converts it into machine code. In c++ to execute the simple problem we have to 
    write more code compared to other langauges, this is the reason why we didn't write complete code in c++. 

    the work of server is to serve the request. server is javascript file. there are three layers in the website, they are-
    fontend, backend (in backend there are two two one is server and one is database). the server will present in middle. data will
    stored at database. we will request the server and the server bring the data from the database and send it to frontend. here if we
    won't use server and we will directly request the database, then the database credentials will be present in the frontend and
    our data will be visible to everyone. so we will keep our credentials of database in the server. In server we also write the
    bussiness logic (i.e it means specific rues and algorithms that dictate how a softwafe application handles data and performs 
    operations based on the bussiness requirements.). and in server we also write the limits for example how much money can be withdraw
    from the account incase of banking (only 5,00,000 can be withdraw per day), these type of things also we will write in the server.
    if we write this in frontend, then user can read this and he can change the limit value.

    earlier the server was written in c++,java,python.. the javascript is only used in frontend only, but now js is used in both. 
    but after node js, the both frontend and backend is written in the js. Node js contains V8 engine and global object, console.log(),
    Dom, setTimeout, setInterva, fetch()... etc so here V8 engine contains the access of this Global object and all other properties.
    the V8 engine follows the ECMA script. earlier the server is written in c++, here they updated the c++ code of server by adding the node js
    i.e by adding the V8 engine code to the c++ code, by this the c++ code will understand the javascript code. V8 engine code can be embedded 
    into any c++ application. By this the Node js made us to write the frontend and backend code in javascript.
    */}


 const sum = require("./second"); {/* here to bring the data from other file, we use require(). this method is known as common js module (cjs). here we
    // cannot call the function present in another file. here these functions will be treated as private and the access of this functions won't
    // be given to the other file until and unless we don't export it. this functions will come as private from the other file. it will imported 
    // in the IIFE format if we use require() method. here IIFE means "immediately invoked function expression" is an idiom in which a javascript
    // function runs as soon as it is defined. the format of it is " (function(){
                                                                         code;
    //                                                                 })(); "        it is also known as self executing anonymous function.
    in this manner the require function will work. here we can also call the fuction present in another file by using the module.exports, this
    is the older process. But now the latest one is import and export . present also many members are using this require() method. here by default
    the Node js will support the cjs (common js module). here the Node js will not understand the MJS (import and export wala). so to solve this
    problem we have to change our file name as the " .mjs " instead of " .js ". but everytime we can't do this changing of file name. so to solve
    this problem we have to write the " type:module " in the package.json file. By this Node js will understand the MJS.
    
*/}


    sum(3,4);
    console.log("ram");