import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const GHL_API_KEY = process.env.GHL_API_KEY;
const GHL_LOCATION_ID = process.env.GHL_LOCATION_ID;
const GHL_BASE_URL = process.env.GHL_BASE_URL || 'https://rest.gohighlevel.com/v1';

if (!GHL_API_KEY || !GHL_LOCATION_ID) {
  console.error('Error: GHL_API_KEY and GHL_LOCATION_ID environment variables are required');
  process.exit(1);
}

const ghlClient = axios.create({
  baseURL: GHL_BASE_URL,
  headers: {
    'Authorization': `Bearer ${GHL_API_KEY}`,
    'Content-Type': 'application/json'
  }
});

async function callGHLAPI(method, endpoint, data = null) {
  try {
    const config = {
      method,
      url: endpoint,
      params: {
        locationId: GHL_LOCATION_ID
      }
    };
    
    if (data) {
      config.data = data;
    }
    
    const response = await ghlClient(config);
    return response.data;
  } catch (error) {
    console.error(`GHL API Error: ${error.message}`);
    throw new Error(`Go High Level API error: ${error.response?.data?.message || error.message}`);
  }
}

// Test connection
async function testConnection() {
  try {
    console.log('Testing Go High Level API connection...');
    const result = await callGHLAPI('GET', '/contacts?limit=1');
    console.log('✅ Go High Level API connection successful!');
    console.log('Server is ready to use with Claude!');
    return true;
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
    console.log('Please check your API key and location ID');
    return false;
  }
}

// Run the test
testConnection();
