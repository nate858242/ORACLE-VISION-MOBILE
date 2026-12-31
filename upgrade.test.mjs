import test from 'node:test';import assert from 'node:assert/strict';import * as c from '../core.mjs';
test('adaptive interval backs off under load',()=>{assert.equal(c.interval(40,100),150);assert.equal(c.interval(40,10),40)});
test('online media accepts only HTTPS',()=>{assert.equal(c.mediaURL('https://example.com/a.jpg'),'https://example.com/a.jpg');assert.throws(()=>c.mediaURL('javascript:alert(1)'))});
