module.exports = (io) => {
  io.on('connection', (socket) => {
    console.log('🍌 User connected:', socket.id);

    socket.on('sendMessage', (data) => {
      const { chatKey, text, from } = data;
      const message = { from, text, timestamp: Date.now() };
      io.emit('newMessage', { chatKey, message }); // broadcast for demo
    });

    socket.on('disconnect', () => {
      console.log('User disconnected');
    });
  });
};