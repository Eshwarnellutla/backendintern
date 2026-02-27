const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Generate JWT
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRE || '30d',
    });
};

// @desc    Register a user
// @route   POST /api/v1/auth/register
// @access  Public
const registerUser = async (req, res, next) => {
    try {
        const { name, email, password, role } = req.body;

        // Check if user exists
        const userExists = await User.findOne({ where: { email } });

        if (userExists) {
            res.status(400);
            throw new Error('User already exists');
        }

        // Create user
        const user = await User.create({
            name,
            email,
            password,
            role: role || 'user',
        });

        if (user) {
            res.status(201).json({
                success: true,
                data: {
                    _id: user.id, // Keeping _id for frontend compatibility
                    name: user.name,
                    email: user.email,
                    role: user.role,
                    token: generateToken(user.id),
                }
            });
        } else {
            res.status(400);
            throw new Error('Invalid user data');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Authenticate a user
// @route   POST /api/v1/auth/login
// @access  Public
const loginUser = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // Validate email & password
        if (!email || !password) {
            res.status(400);
            throw new Error('Please provide an email and password');
        }

        // Check for user (must use scope with password)
        const user = await User.scope('withPassword').findOne({ where: { email } });

        if (!user) {
            res.status(401);
            throw new Error('Invalid credentials');
        }

        // Check if password matches
        const isMatch = await user.matchPassword(password);

        if (!isMatch) {
            res.status(401);
            throw new Error('Invalid credentials');
        }

        res.status(200).json({
            success: true,
            data: {
                _id: user.id, // Keeping _id for frontend compatibility
                name: user.name,
                email: user.email,
                role: user.role,
                token: generateToken(user.id),
            }
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get current logged in user
// @route   GET /api/v1/auth/me
// @access  Private
const getMe = async (req, res, next) => {
    try {
        // req.user is already set by protect middleware
        res.status(200).json({
            success: true,
            data: {
                _id: req.user.id, // For frontend compatibility
                name: req.user.name,
                email: req.user.email,
                role: req.user.role,
            },
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    registerUser,
    loginUser,
    getMe,
};
