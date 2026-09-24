const fs = require('fs');
const path = require('path');
const clientId = String(process.env.GOOGLE_CLIENT_ID || '').trim();
if (clientId && !/^\d+-[a-z0-9-]+\.apps\.googleusercontent\.com$/.test(clientId)) {
  throw new Error('GOOGLE_CLIENT_ID is not a valid Google OAuth web client ID.');
}
const out = path.join(__dirname, 'public');
fs.mkdirSync(out, {recursive:true});
fs.copyFileSync(path.join(__dirname, 'source.html'), path.join(out, 'index.html'));
fs.writeFileSync(path.join(out, 'config.js'),
  'window.MPW_DEPLOYED=true;window.MPW_GOOGLE_CLIENT_ID='+JSON.stringify(clientId)+';\n');
console.log('Built Minh Phuc Workspace for Vercel'+(clientId?' with Google Calendar configuration.':'. Configure GOOGLE_CLIENT_ID to enable Google Calendar.'));
