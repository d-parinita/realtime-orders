const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const orderRoutes = require('./routes/order');

dotenv.config();

const MONGO_URI = process.env.MONGO_URI;
const PORT = process.env.PORT;

async function start() {
    await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('Connected to MongoDB');
    const app = express();
    app.use(cors());
    app.use(express.json());
    app.use('/orders', orderRoutes);
    const server = http.createServer(app);
    const io = new Server(server, { cors: { origin: '*', methods: ['GET', 'POST'] } });
    require('./socket')(io, mongoose.connection);
    server.listen(PORT, () => console.log(`Server listening on ${PORT}`));
}

start().catch(err => {
    console.error(err);
    process.exit(1);
});