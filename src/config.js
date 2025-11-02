// src/config.js
const API_URL = import.meta.env.PROD 
  ? 'https://your-backend-name.onrender.com'  // Update this after deploying backend
  : 'http://localhost:5000';

export default API_URL;