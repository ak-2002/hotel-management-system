// Very simple SQL Server connection test
const sql = require('mssql');

const config = {
  server: 'localhost\\SQLEXPRESS',
  database: 'HotelDB',
  options: {
    encrypt: false,
    trustServerCertificate: true,
    enableArithAbort: true,
    trustedConnection: true,
    integratedSecurity: true
  }
};

console.log('🧪 Testing simple SQL Server connection...');
console.log('📋 Config:', {
  server: config.server,
  database: config.database,
  trustedConnection: config.options.trustedConnection
});

sql.connect(config)
  .then(pool => {
    console.log('✅ Connected successfully!');
    return pool.request().query('SELECT 1 as test');
  })
  .then(result => {
    console.log('✅ Query successful:', result.recordset);
    process.exit(0);
  })
  .catch(err => {
    console.error('❌ Connection failed:', err.message);
    console.log('\n💡 Troubleshooting tips:');
    console.log('1. Make sure SQL Server Express is running');
    console.log('2. Enable TCP/IP in SQL Server Configuration Manager');
    console.log('3. Restart SQL Server service after enabling TCP/IP');
    process.exit(1);
  }); 