# Order Management App

A simple order management app with real-time updates. Built with Node.js, Express, MongoDB, Next.js, and Socket.IO.

## Features

- Create and view orders
- Real-time updates when orders change
- Order status tracking (pending, shipped, delivered)
- Clean UI with Tailwind CSS

## Setup

The app has two parts - backend and frontend.

## Prerequisites

- Node.js
- MongoDB
- npm

## Installation

1. Clone the repo
   ```bash
   git clone <repository-url>
   cd Pori
   ```

2. Install backend dependencies
   ```bash
   cd realtime-backend
   npm install
   ```

3. Install frontend dependencies
   ```bash
   cd ../realtime-frontend
   npm install
   ```

4. Create environment files

   Backend `.env` file:
   ```env
   MONGO_URI=mongodb://localhost:27017/orders
   PORT=5000
   ```

   Frontend `.env.local` file:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000
   NEXT_PUBLIC_SOCKET_URL=http://localhost:5000
   ```

## Running the app

1. Start MongoDB

2. Start backend
   ```bash
   cd realtime-backend
   npm start
   ```

3. Start frontend
   ```bash
   cd realtime-frontend
   npm run dev
   ```

4. Open http://localhost:3000

## API

- `GET /orders` - Get all orders
- `POST /orders` - Create order
- `PUT /orders/:id` - Update order
- `DELETE /orders/:id` - Delete order

## Tech Stack

**Backend:**
- Node.js, Express
- MongoDB, Mongoose
- Socket.IO

**Frontend:**
- Next.js, React
- Tailwind CSS
- Socket.IO Client

## How it works

1. Create orders through the form
2. Orders save to MongoDB
3. MongoDB change streams detect changes
4. Socket.IO sends updates to all clients
5. Frontend updates automatically

## Project Structure

```
dev/
├── realtime-backend/
│   ├── controllers/order.js
│   ├── models/Order.js
│   ├── routes/order.js
│   ├── socket/index.js
│   └── index.js
├── realtime-frontend/
│   └── src/app/
│       ├── components/
│       │   ├── OrderList.js
│       │   └── NewOrderForm.js
│       └── page.js
└── README.md
```

## Issues

- Make sure MongoDB is running
- Check environment variables
- Backend runs on port 5000, frontend on 3000