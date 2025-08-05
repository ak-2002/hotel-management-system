// Simple API test script
const axios = require('axios');

const BASE_URL = 'http://localhost:5000';

async function testEndpoint(endpoint, method = 'GET', data = null) {
  try {
    console.log(`\n🧪 Testing: ${method} ${endpoint}`);
    
    let response;
    if (method === 'GET') {
      response = await axios.get(`${BASE_URL}${endpoint}`);
    } else if (method === 'POST') {
      response = await axios.post(`${BASE_URL}${endpoint}`, data);
    }
    
    console.log(`✅ SUCCESS: ${method} ${endpoint}`);
    console.log(`📊 Status: ${response.status}`);
    console.log(`📋 Data: ${JSON.stringify(response.data, null, 2)}`);
    return true;
  } catch (error) {
    console.log(`❌ FAILED: ${method} ${endpoint}`);
    console.log(`💥 Error: ${error.message}`);
    return false;
  }
}

async function testAllEndpoints() {
  console.log('🔍 Testing Hotel Management System API endpoints...');
  
  const tests = [
    { endpoint: '/', method: 'GET' },
    { endpoint: '/api/health', method: 'GET' },
    { endpoint: '/api/auth/login', method: 'POST', data: { username: 'manager', password: 'manager123' } },
    { endpoint: '/api/auth/login', method: 'POST', data: { username: 'receptionist', password: 'receptionist123' } },
    { endpoint: '/api/bookings', method: 'GET' },
    { endpoint: '/api/checkin', method: 'POST', data: { bookingId: 1 } },
    { endpoint: '/api/checkout', method: 'POST', data: { bookingId: 2 } },
    { endpoint: '/api/reports', method: 'GET' },
    { endpoint: '/api/forecast', method: 'GET' }
  ];
  
  let successCount = 0;
  for (const test of tests) {
    const success = await testEndpoint(test.endpoint, test.method, test.data);
    if (success) successCount++;
  }
  
  console.log(`\n📊 Test Results: ${successCount}/${tests.length} endpoints working`);
  
  if (successCount === tests.length) {
    console.log('🎉 All endpoints are working perfectly!');
    console.log('✅ Ready to build the frontend!');
  } else {
    console.log('⚠️ Some endpoints need attention');
  }
}

testAllEndpoints().catch(console.error); 