# Quick Start Guide

## Prerequisites Check
- [ ] Node.js installed (v14+)
- [ ] MongoDB installed and running
- [ ] npm or yarn available

## Installation (5 minutes)

### Step 1: Install Dependencies
```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### Step 2: Configure Environment
Create `server/.env`:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/food_order_ms
JWT_SECRET=supersecretkey_change_this_in_production
```

### Step 3: Start MongoDB
```bash
# Windows
net start MongoDB

# Mac/Linux
brew services start mongodb-community
# or
sudo systemctl start mongod
```

### Step 4: Seed Database
```bash
cd server
npm run seed
```

### Step 5: Run Application
```bash
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend
cd client
npm run dev
```

## Access Points
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000

## Test Accounts
- **Admin**: admin@example.com / password123
- **Customer**: customer@example.com / password123

## Quick Test
1. Open http://localhost:5173
2. Click "Menu" → Add items to cart
3. Click cart icon → "Proceed to Checkout"
4. Login with customer credentials
5. View your order in "My Orders"
6. Login as admin (new window) → Update order status

## Common Issues

**MongoDB not connecting?**
```bash
# Check if MongoDB is running
mongod --version
# Start MongoDB service
net start MongoDB
```

**Port already in use?**
- Change PORT in server/.env
- Update API URLs in client code

**Dependencies missing?**
```bash
npm install
```

That's it! You're ready to go! 🚀
