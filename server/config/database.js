// Database configuration for SQL Server
const sql = require('mssql');
require('dotenv').config();

// Database configuration object for Windows Authentication
const dbConfig = {
  server: process.env.DB_SERVER || 'localhost\\SQLEXPRESS', // Use environment variable
  database: process.env.DB_NAME || 'HotelDB',
  port: parseInt(process.env.DB_PORT) || 1433, // Use environment variable
  // Windows Authentication - no username/password needed
  options: {
    encrypt: false, // Disable encryption for local development
    trustServerCertificate: true, // Trust self-signed certificates
    enableArithAbort: true,
    requestTimeout: 60000, // Increase timeout to 60 seconds
    connectionTimeout: 60000,
    trustedConnection: true, // Enable Windows Authentication
    integratedSecurity: true // Use Windows Authentication
  },
  authentication: {
    type: 'default',
    options: {
      trustedConnection: true,
      integratedSecurity: true
    }
  },
  pool: {
    max: 10, // Maximum number of connections in pool
    min: 0,  // Minimum number of connections in pool
    idleTimeoutMillis: 30000 // Close connections after 30 seconds of inactivity
  }
};

// Create a connection pool
let pool;

// Function to get database connection
async function getConnection() {
  try {
    if (!pool) {
      console.log('🔌 Creating database connection pool...');
      console.log('📋 Connection config:', {
        server: dbConfig.server,
        database: dbConfig.database,
        port: dbConfig.port,
        trustedConnection: dbConfig.options.trustedConnection
      });
      pool = await sql.connect(dbConfig);
      console.log('✅ Database connected successfully!');
    }
    return pool;
  } catch (error) {
    console.error('❌ Database connection error:', error.message);
    throw error;
  }
}

// Function to test database connection
async function testConnection() {
  try {
    const connection = await getConnection();
    const result = await connection.request().query('SELECT 1 as test');
    console.log('✅ Database connection test successful!');
    return true;
  } catch (error) {
    console.error('❌ Database connection test failed:', error.message);
    return false;
  }
}

// Function to close database connection
async function closeConnection() {
  try {
    if (pool) {
      await pool.close();
      console.log('🔌 Database connection closed.');
    }
  } catch (error) {
    console.error('❌ Error closing database connection:', error.message);
  }
}

// Export functions for use in other files
module.exports = {
  getConnection,
  testConnection,
  closeConnection,
  sql // Export sql for direct queries
}; 