require('dotenv').config();
const { Client, LocalAuth } = require('whatsapp-web.js');
const axios = require('axios');
const qrcode = require('qrcode-terminal');

const API_BASE = process.env.API_BASE_URL || 'http://localhost:3000';

// Initialize WhatsApp client
const client = new Client({
  authStrategy: new LocalAuth({ clientId: "hammy-bot" }),
  puppeteer: { headless: true }
});

// Show QR code in terminal for authentication
client.on('qr', qr => {
  qrcode.generate(qr, { small: true });;
});

client.on('ready', () => {
  console.log('WhatsApp client is ready!');
});

// Listen for incoming messages
client.on('message', async msg => {
  try {
    // Ignore group messages for now
    if (msg.fromMe || msg.isStatus || msg.author) return;

    // Send the message to your Hammy backend API
    const response = await axios.post(`${API_BASE}/api/chat`, {
      message: msg.body,
      userId: msg.from // Use WhatsApp number as userId
    });

    // Send Hammy's reply back to the user
    if (response.data && response.data.reply) {
      await msg.reply(response.data.reply);
    }
  } catch (err) {
    console.error('Error handling WhatsApp message:', err);
    await msg.reply("Sorry, something went wrong. Please try again later.");
  }
});

client.initialize();

