import assert from 'node:assert/strict';
import { Buffer } from 'node:buffer';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

async function font(weight) {
  const data = await readFile(
    new URL(`../assets/fonts/GoogleSans-${weight}.ttf`, import.meta.url),
  );
  const tables = new Map();
  for (let i = 0; i < data.readUInt16BE(4); i++) {
    const entry = 12 + i * 16;
    tables.set(
      data.toString('ascii', entry, entry + 4),
      data.readUInt32BE(entry + 8),
    );
  }
  const name = tables.get('name'),
    strings = name + data.readUInt16BE(name + 4);
  let postscript;
  for (let i = 0; i < data.readUInt16BE(name + 2); i++) {
    const record = name + 6 + i * 12;
    if (
      data.readUInt16BE(record) === 3 &&
      data.readUInt16BE(record + 6) === 6
    ) {
      const length = data.readUInt16BE(record + 8),
        offset = strings + data.readUInt16BE(record + 10);
      postscript = Buffer.from(data.subarray(offset, offset + length))
        .swap16()
        .toString('utf16le');
    }
  }
  return {
    postscript,
    weight: data.readUInt16BE(tables.get('OS/2') + 4),
    bytes: data.length,
  };
}
test('Google Sans weights have distinct native PostScript identifiers', async () => {
  const fonts = await Promise.all(
    ['Regular', 'Medium', 'SemiBold', 'Bold'].map(font),
  );
  assert.equal(
    new Set(fonts.map((f) => f.postscript)).size,
    4,
    'Native registration must not collide between weights',
  );
  assert.deepEqual(
    fonts.map((f) => f.weight),
    [400, 500, 600, 700],
  );
});
test('bundled Google Sans stays compact and includes its license', async () => {
  const fonts = await Promise.all(
    ['Regular', 'Medium', 'SemiBold', 'Bold'].map(font),
  );
  assert.ok(fonts.every((f) => /^GoogleSans-/.test(f.postscript)));
  assert.ok(fonts.reduce((total, f) => total + f.bytes, 0) < 500000);
  const license = await readFile(
    new URL('../assets/fonts/OFL.txt', import.meta.url),
    'utf8',
  );
  assert.match(license, /SIL OPEN FONT LICENSE/);
});
