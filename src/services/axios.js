// src/axios.js
import axios from 'axios';

const instance = axios.create({
  baseURL: 'https://web.thanks-boss.com/', // Replace with your actual API URL
  timeout: 5000, // Timeout in milliseconds
});

export default instance;