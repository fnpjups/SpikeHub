const express = require('express');
const router = express.Router();
const passport = require('passport');
const User = require('../models/user');

// User Sign Up
router.post('/signup', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Validation
        if (!name || !email || !password) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        if (password.length < 6) {
            return res.status(400).json({ error: 'Password must be at least 6 characters' });
        }

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: 'User with this email already exists' });
        }

        // Create new user
        const newUser = new User({ name, email, password });
        await newUser.save();

        // Set session
        req.session.userId = newUser._id;
        req.session.userRole = newUser.role;

        res.status(201).json({
            message: 'User created successfully',
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                role: newUser.role
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// User Login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validation
        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }

        // Find user
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }

        // Check if user is a Google-only user (no password)
        if (user.googleId && !user.password) {
            return res.status(401).json({ error: 'This account uses Google sign-in. Please sign in with Google.' });
        }

        // Check password
        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }

        // Set session
        req.session.userId = user._id;
        req.session.userRole = user.role;

        res.json({
            message: 'Login successful',
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Check if user is logged in
router.get('/check', (req, res) => {
    if (req.session.userId) {
        res.json({
            loggedIn: true,
            userId: req.session.userId,
            role: req.session.userRole
        });
    } else {
        res.json({ loggedIn: false });
    }
});

// Get current user profile
router.get('/profile', async (req, res) => {
    try {
        if (!req.session.userId) {
            return res.status(401).json({ error: 'Not authenticated' });
        }

        const User = require('../models/user');
        const user = await User.findById(req.session.userId).select('-password');
        
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Logout
router.post('/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({ error: 'Could not log out' });
        }
        res.json({ message: 'Logged out successfully' });
    });
});

// Google OAuth Routes
router.get('/google',
    (req, res, next) => {
        if (!passport.googleOAuthEnabled) {
            return res.status(503).json({ error: 'Google sign-in is not configured on this server' });
        }
        return next();
    },
    passport.authenticate('google', { scope: ['profile', 'email'] })
);

router.get('/google/callback',
    (req, res, next) => {
        if (!passport.googleOAuthEnabled) {
            return res.redirect('/Login.html');
        }
        return next();
    },
    passport.authenticate('google', { failureRedirect: '/Login.html' }),
    (req, res) => {
        // Set session
        req.session.userId = req.user._id;
        req.session.userRole = req.user.role;
        
        // Redirect based on role
        if (req.user.role === 'admin') {
            res.redirect('/AdminPanel.html');
        } else {
            res.redirect('/Profile.html');
        }
    }
);

module.exports = router;
