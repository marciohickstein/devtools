// CRC-32 (IEEE 802.3, reflected poly 0xEDB88320), same as zlib/zip.
const TABLE = new Uint32Array(256).map((_, n) => {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1;
    return c;
});

export function crc32(text) {
    let crc = 0xFFFFFFFF;
    for (const byte of new TextEncoder().encode(text)) {
        crc = TABLE[(crc ^ byte) & 0xFF] ^ (crc >>> 8);
    }
    return (crc ^ 0xFFFFFFFF) >>> 0;
}
