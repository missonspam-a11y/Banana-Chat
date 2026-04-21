const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*", methods: ["GET", "POST"] }
});

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// In-memory data
let usersDB = [];
let messagesStore = {};

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/gunaso', require('./routes/gunaso'));

// Serve frontend
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// Socket.io
require('./socket/socket')(io, usersDB, messagesStore);

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`🍌 Banana Chat running on port ${PORT}`);
});