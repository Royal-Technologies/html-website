// Tailwind CLI config. The brand tokens live in assets/js/tailwind.config.js (also read by
// design-system.html to draw the colour swatches), so we evaluate that file here instead of
// copying it — one source of truth.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const sandbox = { tailwind: {} };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, 'assets/js/tailwind.config.js'), 'utf8'), sandbox);

module.exports = {
  ...sandbox.tailwind.config,
  content: ['./*.html', './assets/js/main.js'],
};
