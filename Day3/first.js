{/** 
    libuv: It is a piece of code written in the C programming langauge. It will present in the Node js along with the V8 engine.
    This libuv is used to handle the asychronous operations like - setTimeout(), setInterval, Fetch, etc.... The libuv will interact with
    the OS of the system and performs the asynchronous tasks. OS contains Timer, Files, Networkcall etc... Here the low-level langauges (c, c++, java) 
    are used to interct with the OS. So the Libuv is written in the C programming language to interact with the OS. here setTimeout() also 
    have some implementaion like bringing the time from system clock and calling the callback function. so here there is a need to interact 
    with the OS, this need will be fulfilled with the libuv. libuv can inteact with any type of OS (like- mac, windows, linux etc...). This 
    libuv is multi-platform C library. here V8 engine will request libuv and libuv will request data from the OS. Here when ever we use the 
    resources of system, we need to take the access of OS compulsorily. without the access of Os it is not possible to use the resources of 
    system. asynchronous tasks are executed by the libuv and the asynchronous functions will be present in the global object. this libuv will
    take the functions from the global object and execute it by taking the required data from the system by interacting with the OS.  This 
    Node js contains many modules like - V8 engine, libuv, http, filesystem, crypto, etc..... 

    The google chrome browser also needs these all data like timer, networkcall, etc... there this libuv will not present. So when we take the 
    new system, at installation of system, it will ask us about the OS of the system. when we give OS name as windows, then it will automatically 
    attach V8 engine and also bring the code for (like- libuv, not libuv) how to access the resources of system according to that OS automatically 
    in C or C++ or any other language.
    **/}
const fs = require('fs');
fs.readFile("./data.json", "utf-8", (err, res) =>{// here after reading the data, the data will be added in the "res" . and if we don't write the
    // "utf-8", then it will return the complete data in binary format becoz the data is stored in the binary format.
    console.log(res); // here this method is used to read the data from the other files. Even though the file present in the same directory, this
    // will be handled to the libuv becoz if we don't do this, then the code will be blocked till the complete data is read from the file. so to
    // avoid this blocking, we handover it to the libuv.
})


fs.readFileSync("./data.json", "utf-8"); // here by writing this the file is read synchronously, i.e the code will be blocked until the data is read.