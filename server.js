const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');
const app = express();
const port = 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// API endpoint to check phone number
app.get('/api/checkPhoneNumber', async (req, res) => {
 const phoneNumber = req.query.phoneNumber;

 try {
 // Replace with your actual API call to a phone number checking service
 const response = await axios.get(`https://api.example.com/checkPhoneNumber?phoneNumber=${phoneNumber}`);

 if (response.data.success) {
 res.json({
 success: true,
 phoneNumber: response.data.phoneNumber,
 status: response.data.status,
 messages: response.data.messages
 });
 } else {
 res.json({
 success: false,
 message: 'Phone number not found or invalid.'
 });
 }
 } catch (error) {
 res.json({
 success: false,
 message: 'Error checking phone number.'
 });
 }
});

// Start the server
app.listen(port, () => {
 console.log(`Server is running on http://localhost:${port}`);
});
