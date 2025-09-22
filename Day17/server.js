{/** 
const express = require('express');
const http = require('http');
const socketIO = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIO(server);

// Serve static files
app.use(express.static('public')); // Here we are serving the folder which contains all files; i.e who hits our api he will be served with html, css, js files.

// Socket.io signaling
io.on('connection', socket => { // here we are connecting the socket.id
  console.log('User connected:', socket.id); 
  
  // Relay signaling data to other peer
  const relay = (event) => { // Here this will emit the offer, answer, candidate details when we pass relay('offer'); relay('answer'); relay('candidate');
    socket.on(event, data => {
      socket.broadcast.emit(event, data);
    });
  };
  // Set up relay for WebRTC signals
  relay('offer');
  relay('answer');
  relay('candidate');
  
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});


server.listen(3000, () => {
  console.log(`Server running on http://localhost:${3000}`);
});

 */}


const express = require('express');
const http = require('http');
const socketIO = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIO(server);

// Serve static files
app.use(express.static('public'));

// Socket.io signaling
io.on('connection', socket => {
  console.log('User connected:', socket.id);
  
  // Relay signaling data to other peer
  const relay = (event) => {
    socket.on(event, data => {
      socket.broadcast.emit(event, data);
    });
  };
  // Set up relay for WebRTC signals
  relay('offer');
  relay('answer');
  relay('candidate');
  
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});


server.listen(3000, () => {
  console.log(`Server running on http://localhost:${3000}`);
});
