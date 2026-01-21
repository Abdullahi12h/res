# Food Order Management System (FOMS)

A full-stack Food Order Management System built with the MERN stack (MongoDB, Express, React, Node.js) and TailwindCSS.

## Features

### Customer Features
- 🍔 Browse menu with category filters
- 🛒 Shopping cart with quantity management
- 💳 Order placement and checkout
- 📦 Order tracking and history
- 🔐 User registration and authentication

### Admin Features
- 📊 Order management dashboard
- 🍕 Menu item management (CRUD operations)
- 📈 Order status updates
- 👥 View all customer orders

### Delivery Staff Features
- 📋 View assigned orders
- 🚚 Update delivery status
- 📍 Access delivery information

## Tech Stack

**Frontend:**
- React with Vite
- TailwindCSS
- React Router
- Axios
- Lucide React Icons

**Backend:**
- Node.js
- Express
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

## Installation

### 1. Clone the repository
```bash
cd "Food order MS"
```

### 2. Install Server Dependencies
```bash
cd server
npm install
```

### 3. Install Client Dependencies
```bash
cd ../client
npm install
```

### 4. Setup Environment Variables
Create a `.env` file in the `server` directory:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/food_order_ms
JWT_SECRET=supersecretkey_change_this_in_production
```

### 5. Start MongoDB
Make sure MongoDB is running on your system:
```bash
# Windows (if installed as service)
net start MongoDB

# Or run mongod manually
mongod
```

### 6. Seed the Database (Optional)
```bash
cd server
node seeder.js
```

This creates sample data:
- **Admin**: admin@example.com / password123
- **Customer**: customer@example.com / password123
- **Delivery**: delivery@example.com / password123

## Running the Application

### Start Backend Server
```bash
cd server
npm run dev
```
Server runs on: `http://localhost:5000`

### Start Frontend Client
```bash
cd client
npm run dev
```
Client runs on: `http://localhost:5173`

## Usage

1. **Register/Login**: Create an account or use seeded credentials
2. **Browse Menu**: View available food items by category
3. **Add to Cart**: Select items and quantities
4. **Checkout**: Place your order
5. **Track Orders**: View order status in real-time
6. **Admin Access**: Login as admin to manage orders and menu

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Menu
- `GET /api/menu` - Get all menu items
- `POST /api/menu` - Add menu item (Admin)
- `PUT /api/menu/:id` - Update menu item (Admin)
- `DELETE /api/menu/:id` - Delete menu item (Admin)

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/myorders` - Get user orders
- `GET /api/orders` - Get all orders (Admin)
- `PUT /api/orders/:id/status` - Update order status (Admin)

## Project Structure

```
Food order MS/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── context/       # React Context providers
│   │   ├── pages/         # Page components
│   │   └── App.jsx        # Main app component
│   └── package.json
│
├── server/                # Express backend
│   ├── controllers/       # Route controllers
│   ├── middleware/        # Auth middleware
│   ├── models/           # Mongoose models
│   ├── routes/           # API routes
│   ├── index.js          # Server entry point
│   └── package.json
│
└── README.md
```

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `mongod`
- Check connection string in `.env`
- Try using `127.0.0.1` instead of `localhost`

### Port Already in Use
- Change PORT in server `.env` file
- Update API URLs in client code accordingly

## Future Enhancements

- Payment gateway integration (Stripe/PayPal)
- Real-time notifications (Socket.io)
- Email/SMS notifications
- Advanced analytics dashboard
- Mobile app version

## License

MIT License
