// config/arcjet.js
const arcjet = require('@arcjet/node').default ?? require('@arcjet/node');
const { shield, detectBot, tokenBucket } = require('@arcjet/node');
require('dotenv').config({ path: '.env.development.local' });

// Initialize Arcjet using the default function export
const aj = arcjet({
  key: process.env.ARCJET_API_KEY,
  characteristics: ['ip.src'],
  rules: [
    shield({ mode: 'LIVE' }),
    detectBot({
      mode: 'LIVE',
      allow: ['CATEGORY:SEARCH_ENGINE'],
    }),
    tokenBucket({
      mode: 'LIVE',
      refillRate: 5,
      interval: 10,
      capacity: 10,
    }),
  ],
});

module.exports = aj;