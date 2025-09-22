const express = require('express');
const app = express();
const { Server } = require("socket.io");
const  http  = require('http');
const path = require('path');

const server = http.createServer(app);
const io = new Server(server); 

app.get('/', (req,res)=>{
    res.sendFile(path.join(__dirname, 'index.html')) // by this our backend will serve the html file to the client when the get request comes.
});

server.listen(3000, ()=>{ 
    console.log("Listening at port 3000");
})

io.on("connection", (socket)=>{ // here if the client wants to connect to the server, then client will connect through this by sending the "connection" msg.
// here with the help of the socket.id, we will identify the client uniquely. here this socket contains the user's information. Here also the key is 
// conformed i.e connection, it won't be changed and socket is the value.

{/** 
    socket.on('message', (data)=>{  // here if any message comes, then that msg will come in this data. Here the data will come in the key:value pairs,
        // here the key is message and the value is data. Here the name of the key can be changed, i.e we can write the another name in place of "message"
        // but we cannot change the name of key in socket.io there the name of the key will be "connection" always. 
        // io.emit('new-message', data); // here this io.emit will broadcast the msg to everyone even for the msg sender also. Here key is new-message 
        // and value is data. 

        socket.broadcast.emit('new-message',data); //here this will send the msg to the others but for the msg sender it won't come.
    })
*/}
    socket.on('message', ({room,msg})=>{ // Here for one-to-one messaging we will pass the socket.id of client in place room here, the remaining code
        // is same for one-to-one(private messaging) also. At the end this one-to-one will also follow the room only. And when we pass the socket.id
        // then after there is no need of writing the " socket.on('join-room',(room)=>{})" code. Here we have to store the socket.id of the client in
        // redis database or server with their unique address like phone number or username. Here whenever the connection will be established between
        // server and client, the server will note down the list which contains the numbers and their socket.id as- "number:socket.id" and this list
        // will be stored in the redis database. Through this list the server will get the socket.id and it will build the one-to-one connection. Here
        // the user can also open the same account in four tabs also , in this case we have to store the all four socket.id of the four tabs becoz the
        // msg has to be sent to the all tabs, here every tab will have different port numbers, this is the reason why every tab will have the different
        // socket.id, So here we have to send the msg to all the tabs where the account is opened, for this we will store the socket.id of all the tabs
        // corresponding to it's phone number in the redis database.

        //io.to(room).emit('new-message', msg); // by this everyone present in the room will gets the msg, even for the sender also
        socket.to(room).emit('new-message', msg); // by this everyone present in the room will gets the msg, but the sender won't get.
    })

    socket.on('join-room',(room)=>{ // Here this will creates an room. And to join this room we have to give the room id and the msg's will be 
    // visible to only room members.
        socket.join(room);
    })

    socket.on("disconnected", ()=>{  // here ".on" means listening .
        console.log("Disconnected from server"); 
    })
})

{/** Here this is not the good method becoz the socket.io code is running after the app.listen is started. This is not good becoz by any reason, if 
    the socket.io is not connected, then the problems will come, so first we will write "const io = new Server(server);" and then we will start the 
    server (i.e we will write app.listen(3000, ()=>{}), so to avoid this problem.

    const server = app.listen(3000, ()=>{ // here we are creating the normal server, which gets normal http requests.
    console.log("Listening at port 3000");
})

const io = new Server(server); // here we are creating the new object and in that we are passing the server. If websocket request comes, then this
// will handle that websocket request, i.e the websocket requests will be handled here.
*/}