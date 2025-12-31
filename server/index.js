const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // Relaxed for debugging
app.use(express.json());

// Request Logger
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

// Database Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/safee')
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.error('MongoDB Connection Error:', err));

const homeRoutes = require('./routes/home');
const aboutRoutes = require('./routes/about');
const reportRoutes = require('./routes/reports');
const resourceRoutes = require('./routes/resources');
const postRoutes = require('./routes/posts');
const authRoutes = require('./routes/auth');
const statsRoutes = require('./routes/stats');

app.use('/api/home', homeRoutes);
app.use('/api/about', aboutRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/resources', resourceRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/stats', statsRoutes);





// Routes
app.get('/', (req, res) => {
    res.send('API SAFEE is running...');
});

app.get('/api/test', (req, res) => {
    res.json({ message: 'Hello from Backend!' });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
