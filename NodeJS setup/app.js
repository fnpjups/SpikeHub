require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const session = require('express-session');
const path = require('path');
const passport = require('./config/passport');

const app = express();
const port = process.env.PORT || 3000;
const isProduction = process.env.NODE_ENV === 'production';

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
if (isProduction) {
    // Render sits behind a proxy; trust it so secure cookies work correctly.
    app.set('trust proxy', 1);
}

// Session configuration
app.use(session({
    secret: process.env.SESSION_SECRET || 'your-super-secret-session-key-change-this',
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: isProduction,
        httpOnly: true,
        sameSite: isProduction ? 'none' : 'lax',
        maxAge: 24 * 60 * 60 * 1000 // 24 hours
    }
}));

// Initialize Passport
app.use(passport.initialize());
app.use(passport.session());

// MongoDB Atlas connection
const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mywebapp';

mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('✅ MongoDB Atlas connected successfully'))
    .catch(err => {
        console.error('❌ MongoDB connection error:', err.message);
        console.log('💡 Make sure you have set MONGODB_URI in your .env file');
    });

// Routes
const users = require('./routes/users');
const auth = require('./routes/auth');
const admin = require('./routes/admin');

app.use('/api/users', users);
app.use('/api/auth', auth);
app.use('/api/admin', admin);

app.listen(port, () => {
    console.log(`🚀 Server running on http://localhost:${port}`);
});