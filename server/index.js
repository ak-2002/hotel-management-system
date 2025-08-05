// Import required modules
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

// Create Express app
const app = express();

// Get port from environment variables or use default
const PORT = process.env.PORT || 5000;

// Middleware setup
// CORS - allows frontend to communicate with backend
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true
}));

// Helmet - adds security headers
app.use(helmet());

// Morgan - HTTP request logger
app.use(morgan('combined'));

// Body parser middleware - allows us to read JSON from requests
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Basic route for testing server health
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Hotel Management System API is running',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    database: 'Not connected (development mode)'
  });
});

// Mock authentication endpoint
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  
  // Mock authentication - in real app, this would check database
  if (username === 'manager' && password === 'manager123') {
    res.json({
      success: true,
      user: {
        id: 1,
        username: 'manager',
        role: 'manager',
        name: 'Hotel Manager'
      },
      message: 'Login successful'
    });
  } else if (username === 'receptionist' && password === 'receptionist123') {
    res.json({
      success: true,
      user: {
        id: 2,
        username: 'receptionist',
        role: 'receptionist',
        name: 'Hotel Receptionist'
      },
      message: 'Login successful'
    });
  } else {
    res.status(401).json({
      success: false,
      message: 'Invalid credentials'
    });
  }
});

// Mock bookings endpoint
app.get('/api/bookings', (req, res) => {
  // Mock data - in real app, this would come from database
  const mockBookings = [
    {
      id: 1,
      guestName: 'John Doe',
      roomNumber: '101',
      checkIn: '2024-01-15',
      checkOut: '2024-01-17',
      status: 'confirmed',
      totalAmount: 299.99
    },
    {
      id: 2,
      guestName: 'Jane Smith',
      roomNumber: '205',
      checkIn: '2024-01-16',
      checkOut: '2024-01-19',
      status: 'checked-in',
      totalAmount: 449.97
    }
  ];
  
  res.json({
    success: true,
    bookings: mockBookings
  });
});

// Mock check-in endpoint
app.post('/api/checkin', (req, res) => {
  const { bookingId } = req.body;
  
  res.json({
    success: true,
    message: `Guest checked in successfully for booking ${bookingId}`,
    bookingId: bookingId
  });
});

// Mock check-out endpoint
app.post('/api/checkout', (req, res) => {
  const { bookingId } = req.body;
  
  res.json({
    success: true,
    message: `Guest checked out successfully for booking ${bookingId}`,
    bookingId: bookingId
  });
});

// Mock reports endpoint
app.get('/api/reports', (req, res) => {
  const mockReport = {
    totalBookings: 25,
    totalRevenue: 12500.00,
    occupancyRate: 85.5,
    averageStay: 2.3,
    topRooms: ['101', '205', '301']
  };
  
  res.json({
    success: true,
    report: mockReport
  });
});

// Mock forecast endpoint
app.get('/api/forecast', (req, res) => {
  const mockForecast = {
    nextWeek: {
      expectedBookings: 18,
      expectedRevenue: 9000.00
    },
    nextMonth: {
      expectedBookings: 75,
      expectedRevenue: 37500.00
    }
  };
  
  res.json({
    success: true,
    forecast: mockForecast
  });
});

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Hotel Management System API',
    version: '1.0.0',
    status: 'Running in development mode (mock data)',
    endpoints: {
      health: '/api/health',
      auth: '/api/auth/login',
      bookings: '/api/bookings',
      checkin: '/api/checkin',
      checkout: '/api/checkout',
      reports: '/api/reports',
      forecast: '/api/forecast'
    }
  });
});

// 404 handler for undefined routes
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Route not found',
    message: `The route ${req.originalUrl} does not exist`
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📊 Health check available at: http://localhost:${PORT}/api/health`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`💡 Using mock data - database connection disabled`);
});

// Handle graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('SIGINT received, shutting down gracefully');
  process.exit(0);
}); 