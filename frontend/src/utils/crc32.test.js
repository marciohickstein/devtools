import { test } from 'node:test';
import assert from 'node:assert/strict';
import { crc32 } from './crc32.js';

test('check value', () => assert.equal(crc32('123456789'), 0xcbf43926));
test('empty', () => assert.equal(crc32(''), 0));
test('unsigned', () => assert.equal(crc32('a'), 0xe8b7be43));
test('utf-8', () => assert.equal(crc32('ação'), 0xc7ad7511));
