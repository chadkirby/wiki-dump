import { test, expect } from 'vitest';
import { decompressBzip2Stream, nodeBufferToArrayBuffer } from '../get-stream';
import { readFile } from 'node:fs/promises';

test('decompressBzip2Stream works on static bzip2 file', async () => {
  const compressedData = await readFile( 'data/test.txt.bz2');
  let result = '';
for await (const chunk of decompressBzip2Stream(nodeBufferToArrayBuffer(compressedData))) {    result += chunk;
  }
  expect(result.trim()).toBe('hello world');
});

