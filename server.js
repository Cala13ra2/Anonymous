const express = require('express');
const app = express();
const server = require('http').createServer(app);
const io = require('socket.io')(server);

app.use(express.static('public'));

const userSockets = new Map();
let adminSocket = null;

io.on('connection', (socket) => {
  console.log('A user connected');
  const role = socket.handshake.query.role;

  if (role === 'admin' || !adminSocket) {
    adminSocket = socket;
    socket.emit('role', 'admin');
  } else {
    userSockets.set(socket.id, socket);
    socket.emit('role', 'user');
  }

  socket.on('userMessage', (msg) => {
    if (adminSocket) {
      adminSocket.emit('userMessage', {from: socket.id, text: msg});
    }
  });

  socket.on('adminReply', (data) => {
    if (socket === adminSocket && userSockets.has(data.to)) {
      userSockets.get(data.to).emit('message', data.text);
    }
  });

  socket.on('disconnect', () => {
    console.log('A user disconnected');
    if (socket === adminSocket) {
      adminSocket = null;
    } else {
      userSockets.delete(socket.id);
    }
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log('Server running on port ' + PORT);
});