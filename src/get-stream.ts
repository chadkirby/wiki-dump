import unbzip2 from 'unbzip2-stream';

/**
 * Decompress bzip2 data as a stream and yield decompressed string chunks
 * @param compressedData ArrayBuffer containing bzip2 compressed data
 * @param chunkSize Size of each chunk to yield
 * @returns AsyncGenerator<string> yielding decompressed string chunks
 */
export async function* decompressBzip2Stream(
	compressedData: ArrayBuffer,
	chunkSize: number = 1024 * 1024,
): AsyncGenerator<string> {
  const stream = unbzip2();
  const textDecoder = new TextDecoder("utf-8");

  // Push compressed data into the stream
  stream.push(compressedData);
  stream.push(null);

  let buffer: Buffer[] = [];
  let ended = false;

  stream.on('data', (chunk: Buffer) => {
    buffer.push(chunk);
  });

  stream.on('end', () => {
    ended = true;
  });

  // Wait for data and yield chunks
  while (!ended || buffer.length > 0) {
    if (buffer.length === 0) {
      await new Promise(resolve => setTimeout(resolve, 10));
      continue;
    }
    const data = Buffer.concat(buffer);
    buffer = [];
    const chunk = textDecoder.decode(data, { stream: true });
    for (let i = 0; i < chunk.length; i += chunkSize) {
      yield chunk.slice(i, i + chunkSize);
    }
  }
}

export function nodeBufferToArrayBuffer(buffer: Buffer): ArrayBuffer {
  // Create a new ArrayBuffer from the buffer's contents to avoid SharedArrayBuffer issues
  const uint8 = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
  const arrayBuffer = new ArrayBuffer(uint8.byteLength);
  new Uint8Array(arrayBuffer).set(uint8);
  return arrayBuffer;
}