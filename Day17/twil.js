// Here this code will generate the username and password. Run this twil.js in the terminal to get the username and password. Here it will give the
// three types of username, url, credentials like below. we can use any one from them. And this will be expired in one hour becoz we fixed time limit
// for it.
{/**
  [
  {
    url: 'stun:global.stun.twilio.com:3478',
    urls: 'stun:global.stun.twilio.com:3478'
  },
  {
    credential: 'xNdbdolRn+AgajD6v6WmB/7u5RUwz0sRMaOXA7FNbx0=',
    url: 'turn:global.turn.twilio.com:3478?transport=udp',
    urls: 'turn:global.turn.twilio.com:3478?transport=udp',
    username: '049ac587ad2b30ed71051e8d0957ac126abd6c6f0768e1a536bcce8c781912ed'
  },
  {
    credential: 'xNdbdolRn+AgajD6v6WmB/7u5RUwz0sRMaOXA7FNbx0=',
    url: 'turn:global.turn.twilio.com:3478?transport=tcp',
    urls: 'turn:global.turn.twilio.com:3478?transport=tcp',
    username: '049ac587ad2b30ed71051e8d0957ac126abd6c6f0768e1a536bcce8c781912ed'
  },
  {
    credential: 'xNdbdolRn+AgajD6v6WmB/7u5RUwz0sRMaOXA7FNbx0=',
    url: 'turn:global.turn.twilio.com:443?transport=tcp',
    urls: 'turn:global.turn.twilio.com:443?transport=tcp',
    username: '049ac587ad2b30ed71051e8d0957ac126abd6c6f0768e1a536bcce8c781912ed'
  }
]
  

const twilio = require('twilio');

// Replace with your actual credentials from Twilio Console
const accountSid = '';
const authToken = '';
const client = twilio(accountSid, authToken);

// Generate TURN credentials
async function getTurnCredentials() {
  try {
    const token = await client.tokens.create({
      ttl: 3600 // 1 hour expiry
    });
    
    // console.log('TURN Server Configuration:');
    // console.log(JSON.stringify(token.iceServers, null, 2));
    
    console.log(token.iceServers);
    return token.iceServers;
  } catch (error) {
    console.error('Error:', error.message);
  }
}

getTurnCredentials();



*/}


const twilio = require('twilio');

// Replace with your actual credentials from Twilio Console
const accountSid = '';
const authToken = '';
const client = twilio(accountSid, authToken);

// Generate TURN credentials
async function getTurnCredentials() {
  try {
    const token = await client.tokens.create({
      ttl: 3600 // 1 hour expiry
    });
    
    // console.log('TURN Server Configuration:');
    // console.log(JSON.stringify(token.iceServers, null, 2));
    
    console.log(token.iceServers);
    return token.iceServers;
  } catch (error) {
    console.error('Error:', error.message);
  }
}

getTurnCredentials();