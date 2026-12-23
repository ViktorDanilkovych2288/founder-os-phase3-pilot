const assert = require('assert');
const { greet } = require('../src/greet');
assert.strictEqual(greet('Viktor'), 'Hello, Viktor');
assert.strictEqual(greet(), 'Hello, friend');
console.log('PASS: greet.test.js');
