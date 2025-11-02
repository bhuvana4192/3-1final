// src/config.js
const API_URL = import.meta.env.PROD 
  ?  'https://three-1final-4.onrender.com'  // Update this after deploying backend
  : 'http://localhost:5174';

export default API_URL;