// Test file for API endpoints
// Run this with: node test_endpoints.js

const fetch = require('node-fetch'); // You might need to install this: npm install node-fetch

const BASE_URL = 'http://localhost:5000/api';

// Test function
async function testEndpoint(endpoint, method = 'GET', body = null) {
  try {
    const options = {
      method: method,
      headers: {
        'Content-Type': 'application/json'
      }
    };
    
    if (body) {
      options.body = JSON.stringify(body);
    }
    
    console.log(`\n🔍 Testing: ${method} ${endpoint}`);
    const response = await fetch(`${BASE_URL}${endpoint}`, options);
    const data = await response.json();
    
    console.log(`✅ Status: ${response.status}`);
    console.log(`📄 Response:`, JSON.stringify(data, null, 2));
    
    return { success: response.ok, data };
  } catch (error) {
    console.log(`❌ Error: ${error.message}`);
    return { success: false, error: error.message };
  }
}

// Test all endpoints
async function runTests() {
  console.log('🚀 Starting API Tests...\n');
  
  // Test 1: Health check
  await testEndpoint('/health');
  
  // Test 2: Get all categories
  await testEndpoint('/categories');
  
  // Test 3: Get dashboard content
  await testEndpoint('/dashboard-content');
  
  // Test 4: Search for movies
  await testEndpoint('/search?q=Oppenheimer&type=movie');
  
  // Test 5: Get trending content
  await testEndpoint('/trending?limit=3');
  
  // Test 6: Get movies by year (our new endpoint)
  await testEndpoint('/movies/year/2023?limit=5');
  
  // Test 7: Get content by category
  await testEndpoint('/category/Action?limit=3');
  
  // Test 8: Get statistics
  await testEndpoint('/stats');
  
  console.log('\n🎉 All tests completed!');
}

// Run tests if this file is executed directly
if (require.main === module) {
  runTests();
}

module.exports = { testEndpoint }; 