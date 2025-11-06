const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Enable CORS for all routes
app.use(cors());

// Basic middleware
app.use(express.json());

// Request logger
app.use((req, res, next) => {
    console.log(`📨 ${req.method} ${req.path}`);
    next();
});

// Test route
app.get('/test', (req, res) => {
  res.json({ message: 'Test endpoint working!' });
});

// Simple task routes
app.get('/api/tasks', (req, res) => {
  res.json({ message: 'Tasks endpoint working!', tasks: [] });
});

app.post('/api/tasks', (req, res) => {
  console.log('Received data:', req.body);
  res.json({ message: 'Task created!', task: req.body });
});

// Import routes
const taskRoutes = require('./routes/tasks');

// Health check route
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Server is running' });
});

// Use task routes
app.use('/api/tasks', taskRoutes);

// Error handling
app.use((err, req, res, next) => {
    console.error('❌ Error:', err);
    res.status(500).json({
        status: 'error',
        message: err.message
    });
});

// Handle 404 - Keep this as the last route
app.use((req, res) => {
  res.status(404).json({
    status: 'error',
    message: 'Route not found'
  });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log('Try these endpoints:');
    console.log(`- Health check: http://localhost:${PORT}/api/health`);
    console.log(`- Get tasks: http://localhost:${PORT}/api/tasks`);
});
