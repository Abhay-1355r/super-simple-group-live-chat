const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Serve the index.html file when visiting http://localhost:3000
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

// Event listener for every new user/tab that connects
io.on('connection', (socket) => {
  console.log('User connected with ID:', socket.id);

  // Listen for 'chat-message' sent from this specific user
  socket.on('chat-message', (data) => {
    // Broadcast the message object to EVERY connected user
    io.emit('chat-message', data);
  });

  // Listen for user disconnect
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});