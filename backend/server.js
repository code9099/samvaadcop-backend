// --- Loading server.js file (Version 14 - DEPLOYMENT READY) ---
console.log("--- Loading server.js (Version 14 - DEPLOYMENT READY) ---");

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');
const csurf = require('csurf');

const app = express();
// The cloud server will provide a PORT. We use that, or 3001 on your local machine.
const PORT = process.env.PORT || 3001; 

const { BHASHINI_USER_ID, ULCA_API_KEY, BHASHINI_API_KEY } = process.env;

app.use(cors());
app.use(express.json());

// CSRF protection middleware
const csrfProtection = csurf({ cookie: true });
app.use(csrfProtection);

// Endpoint to get CSRF token
app.get('/api/csrf-token', (req, res) => {
  res.json({ csrfToken: req.csrfToken() });
});

app.post('/api/translate', async (req, res) => {
    // This is the working direct API call logic from Version 13
    console.log('Received a request to translate:', req.body.text);
    const options = {
        method: 'POST',
        url: 'https://inference.bhashini.gov.in/api/v1/translate',
        headers: {
            'Authorization': `Bearer ${BHASHINI_API_KEY}`,
            'Content-Type': 'application/json'
        },
        data: {
            "source_language": "en",
            "target_language": "hi",
            "text": req.body.text
        }
    };
    try {
        const response = await axios.request(options);
        const translatedText = response.data.translated_text;
        res.json({ translation: translatedText });
    } catch (error) {
        console.error('--- DIRECT API ERROR ---');
        if (error.response) {
            console.error("Data:", error.response.data);
            console.error("Status:", error.response.status);
        } else {
            console.error('Error Message:', error.message);
        }
        res.status(500).json({ message: 'Failed to translate' });
    }
});

app.listen(PORT, () => {
    console.log(`Backend server is now running on port: ${PORT}`);
});