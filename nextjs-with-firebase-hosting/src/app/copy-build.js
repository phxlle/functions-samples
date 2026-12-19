const fs = require('node:fs');
const path = require('node:path');

// Firebase deploys the functions directory, while Next builds inside the app.
const source = path.join(__dirname, '.next');
const target = path.join(__dirname, '../functions/next');
fs.cpSync(source, target, {
  recursive: true,
  filter: file => file !== path.join(source, 'cache'),
});
