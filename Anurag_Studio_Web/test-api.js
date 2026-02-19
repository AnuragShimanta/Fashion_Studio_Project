// Test script to verify Gemini API connection
const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

async function testGeminiAPI() {
    try {
        console.log('Testing Gemini API...');
        console.log('API Key:', process.env.GOOGLE_API_KEY ? 'Present (length: ' + process.env.GOOGLE_API_KEY.length + ')' : 'Missing');
        console.log('Model:', process.env.GEMINI_MODEL);

        const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
        const model = genAI.getGenerativeModel({ model: process.env.GEMINI_MODEL });

        console.log('\nSending test prompt...');
        const result = await model.generateContent('Say "Hello, API is working!" in JSON format: {"message": "your message here"}');
        const response = await result.response;
        const text = response.text();

        console.log('\n✅ SUCCESS! API Response:');
        console.log(text);

    } catch (error) {
        console.error('\n❌ ERROR:');
        console.error('Message:', error.message);
        console.error('Details:', error.toString());
        if (error.stack) {
            console.error('Stack:', error.stack);
        }
    }
}

testGeminiAPI();
