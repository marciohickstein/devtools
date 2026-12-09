# CRC32 Panel — Design

**Intent:** a new tab that shows the CRC-32 of typed text, the way common online CRC32 tools do.

**Goals**
- New "CRC32" tab in `App.jsx`, right after Hash, in the same card style as the other panels.
- Layout: "Input Text" textarea → "CRC32 (hexadecimal)" with Copy button → "CRC32 (unsigned decimal)".
- Hex output is lowercase, 8 digits, zero-padded (e.g. `4bb074fa`). Decimal is the unsigned 32-bit value.
- Updates live as you type; no Generate button. Empty input → both outputs empty.
- Text is encoded as UTF-8 before computing (matches the `crc32` CLI and online tools).

**Non-goals:** other CRC variants, load-from-file, uppercase toggle, hex/binary input.

**Approaches**
- **Browser (chosen):** a ~15-line table-based `crc32` util in the frontend. Instant, no server round-trip, same direction as the recent move of URL encode/decode to the browser.
- Backend route on Node's `zlib.crc32`: rejected — a round-trip for something the browser does instantly.

**Decided:** CRC-32 (IEEE, poly `0xEDB88320` reflected) only, no new dependency. Known values: `"123456789"` → `cbf43926`, `""` → `00000000`.

**Left to the builder:** card icon and markup details, following `HashComponent.jsx`.
