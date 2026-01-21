const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const MenuItem = require('./models/MenuItem');
const Category = require('./models/Category');
const connectDB = require('./db');

dotenv.config();
connectDB();

const importData = async () => {
    try {
        await User.deleteMany();
        await MenuItem.deleteMany();
        await Category.deleteMany();

        const createdUsers = await User.create([
            {
                name: 'Admin Manager',
                email: 'admin@jaa.so',
                password: 'password123',
                role: 'admin',
                staffPin: '123456'
            },
            {
                name: 'Staff Member',
                email: 'staff@jaa.so',
                password: 'password123',
                role: 'delivery',
                staffPin: '654321'
            },
            {
                name: 'Regular Customer',
                email: 'customer@jaa.so',
                password: 'password123',
                role: 'customer'
            }
        ]);

        const categories = [
            { name: 'Pizza' },
            { name: 'Pasta' },
            { name: 'Burgers' },
            { name: 'Desserts' },
            { name: 'Drinks' }
        ];

        await Category.insertMany(categories);

        const sampleMenu = [
            {
                name: 'Butter Chicken Pizza',
                description: 'Tender butter chicken pieces with creamy tomato base and mozzarella.',
                price: 15.00,
                category: 'Pizza',
                imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800',
                isAvailable: true,
                sizes: [
                    { name: 'Small', price: 12.00 },
                    { name: 'Medium', price: 15.00 },
                    { name: 'Large', price: 18.00 }
                ],
                toppings: [
                    { name: 'Extra Cheese', price: 2.00 },
                    { name: 'Olives', price: 1.50 },
                    { name: 'Jalapenos', price: 1.50 }
                ]
            },
            {
                name: 'Odkac Meat Pizza',
                description: 'Traditional Somali jerky (Odkac) with onions and green peppers.',
                price: 16.50,
                category: 'Pizza',
                imageUrl: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=800',
                isAvailable: true,
                sizes: [
                    { name: 'Small', price: 13.50 },
                    { name: 'Medium', price: 16.50 },
                    { name: 'Large', price: 19.50 }
                ],
                toppings: [
                    { name: 'Green Chillies', price: 1.00 },
                    { name: 'Mushrooms', price: 2.00 }
                ]
            },
            {
                name: 'Margherita Pizza',
                description: 'Classic Margherita with tomato sauce, mozzarella, and fresh basil.',
                price: 10.99,
                category: 'Pizza',
                imageUrl: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&q=80&w=800',
                isAvailable: true,
                sizes: [
                    { name: 'Small', price: 8.99 },
                    { name: 'Medium', price: 10.99 },
                    { name: 'Large', price: 12.99 }
                ],
                toppings: []
            },
            {
                name: 'Penne Arrabbiata',
                description: 'Spicy tomato sauce with garlic and red chili flakes.',
                price: 12.00,
                category: 'Pasta',
                imageUrl: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&q=80&w=800',
                isAvailable: true,
                sizes: [
                    { name: 'Standard', price: 12.00 }
                ],
                toppings: [
                    { name: 'Chicken', price: 4.00 }
                ]
            }
        ];

        await MenuItem.insertMany(sampleMenu);

        console.log('✅ Jaa Pizzeria Data Imported Successfully!');
        process.exit();
    } catch (error) {
        console.error(`❌ Error: ${error}`);
        process.exit(1);
    }
};

importData();
