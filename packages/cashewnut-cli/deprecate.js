#!/usr/bin/env node
const message = `\nCashewnut CLI (cashewnut-cli) is deprecated.\n\nPlease install and use the new package instead:\n  npm install -g cashewnut-sdk\n\nThe command name remains the same: \"cashewnut\".\nMore info: https://www.npmjs.com/package/cashewnut-sdk\n`;

console.error(message);
process.exitCode = 1;
