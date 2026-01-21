const User = require('../models/User');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (user && (await user.matchPassword(password))) {
            if (user.status === 'suspended') {
                return res.status(403).json({ message: 'Your account has been suspended. Please contact support.' });
            }

            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                status: user.status,
                token: generateToken(user._id),
            });
        } else {
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Server error during login' });
    }
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        // Validation
        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Please provide name, email, and password' });
        }

        if (password.length < 6) {
            return res.status(400).json({ message: 'Password must be at least 6 characters' });
        }

        const userExists = await User.findOne({ email });

        if (userExists) {
            return res.status(400).json({ message: 'User already exists with this email' });
        }

        const user = await User.create({
            name,
            email,
            password,
            role: 'customer'
        });

        if (user) {
            res.status(201).json({
                message: 'Registration successful! Please log in to continue.'
            });
        } else {
            res.status(400).json({ message: 'Invalid user data' });
        }
    } catch (error) {
        console.error('Registration error:', error);

        // Handle duplicate key error
        if (error.code === 11000) {
            return res.status(400).json({ message: 'Email already registered' });
        }

        // Handle validation errors
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({ message: messages.join(', ') });
        }

        res.status(500).json({ message: 'Server error during registration' });
    }
};

// @desc    Auth staff & get token (PIN login)
// @route   POST /api/auth/staff-login
// @access  Public
const staffLogin = async (req, res) => {
    try {
        const { pin } = req.body;

        if (!pin || pin.length !== 6) {
            return res.status(400).json({ message: 'Please provide a 6-digit PIN' });
        }

        const user = await User.findOne({ staffPin: pin });

        if (user) {
            if (user.status === 'suspended') {
                return res.status(403).json({ message: 'Your account has been suspended.' });
            }

            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                status: user.status,
                token: generateToken(user._id),
            });
        } else {
            res.status(401).json({ message: 'Invalid Staff PIN' });
        }
    } catch (error) {
        console.error('Staff Login error:', error);
        res.status(500).json({ message: 'Server error during staff login' });
    }
};

module.exports = { loginUser, registerUser, staffLogin };
