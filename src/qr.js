// Minimal QR code generator for Cloudflare Workers (no Canvas/Node dependencies)
// Generates QR codes as SVG strings or data URIs

const EC_LEVEL = 1; // 0=L, 1=M, 2=Q, 3=H

// QR code generator using only basic JS operations
// Based on the QR code specification (ISO 18004)

function generateQR(text) {
    // Use a simple QR encoding approach
    const data = encodeData(text);
    const size = data.size;
    const modules = data.modules;

    return { modules, size };
}

function encodeData(text) {
    // Determine version needed (1-40)
    const bytes = new TextEncoder().encode(text);
    const len = bytes.length;

    // Find minimum version that fits (byte mode, EC level M)
    const capacities = [0, 16, 28, 44, 64, 86, 108, 124, 154, 182, 216, 254, 290, 334, 365, 415, 453, 507, 563, 627,
        669, 714, 782, 860, 914, 1000, 1062, 1128, 1193, 1267, 1373, 1455, 1541, 1631, 1725, 1812, 1914, 1992, 2102, 2216, 2334];

    let version = 1;
    for (let v = 1; v <= 40; v++) {
        if (capacities[v] >= len) { version = v; break; }
        if (v === 40) version = 40;
    }

    const size = version * 4 + 17;
    const modules = Array.from({ length: size }, () => new Uint8Array(size));
    const reserved = Array.from({ length: size }, () => new Uint8Array(size));

    // Place finder patterns
    placeFinder(modules, reserved, 0, 0);
    placeFinder(modules, reserved, size - 7, 0);
    placeFinder(modules, reserved, 0, size - 7);

    // Place alignment patterns
    const alignPos = getAlignmentPositions(version);
    for (const r of alignPos) {
        for (const c of alignPos) {
            if (reserved[r]?.[c]) continue;
            placeAlignment(modules, reserved, r, c);
        }
    }

    // Place timing patterns
    for (let i = 8; i < size - 8; i++) {
        if (!reserved[6][i]) {
            modules[6][i] = (i % 2 === 0) ? 1 : 0;
            reserved[6][i] = 1;
        }
        if (!reserved[i][6]) {
            modules[i][6] = (i % 2 === 0) ? 1 : 0;
            reserved[i][6] = 1;
        }
    }

    // Dark module
    modules[size - 8][8] = 1;
    reserved[size - 8][8] = 1;

    // Reserve format info areas
    for (let i = 0; i < 8; i++) {
        reserved[8][i] = 1;
        reserved[8][size - 1 - i] = 1;
        reserved[i][8] = 1;
        reserved[size - 1 - i][8] = 1;
    }
    reserved[8][8] = 1;

    // Reserve version info areas (version >= 7)
    if (version >= 7) {
        for (let i = 0; i < 6; i++) {
            for (let j = 0; j < 3; j++) {
                reserved[i][size - 11 + j] = 1;
                reserved[size - 11 + j][i] = 1;
            }
        }
    }

    // Encode data
    const dataCodewords = encodeByteMode(bytes, version);
    const ecCodewords = generateEC(dataCodewords, version);
    const allCodewords = interleave(dataCodewords, ecCodewords, version);

    // Convert to bit stream
    const bits = [];
    for (const cw of allCodewords) {
        for (let i = 7; i >= 0; i--) {
            bits.push((cw >> i) & 1);
        }
    }

    // Place data bits
    let bitIdx = 0;
    let upward = true;

    for (let col = size - 1; col >= 0; col -= 2) {
        if (col === 6) col = 5; // Skip timing column

        const rows = upward
            ? Array.from({ length: size }, (_, i) => size - 1 - i)
            : Array.from({ length: size }, (_, i) => i);

        for (const row of rows) {
            for (let c = 0; c < 2; c++) {
                const cc = col - c;
                if (cc < 0) continue;
                if (reserved[row][cc]) continue;
                modules[row][cc] = bitIdx < bits.length ? bits[bitIdx++] : 0;
            }
        }
        upward = !upward;
    }

    // Apply mask (mask 0: (row + col) % 2 === 0)
    const mask = 0;
    for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
            if (reserved[r][c]) continue;
            if ((r + c) % 2 === 0) {
                modules[r][c] ^= 1;
            }
        }
    }

    // Place format info
    placeFormatInfo(modules, EC_LEVEL, mask, size);

    // Place version info
    if (version >= 7) {
        placeVersionInfo(modules, version, size);
    }

    return { modules, size };
}

function placeFinder(modules, reserved, row, col) {
    const pattern = [
        [1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 0, 0, 1],
        [1, 0, 1, 1, 1, 0, 1],
        [1, 0, 1, 1, 1, 0, 1],
        [1, 0, 1, 1, 1, 0, 1],
        [1, 0, 0, 0, 0, 0, 1],
        [1, 1, 1, 1, 1, 1, 1],
    ];

    for (let r = -1; r <= 7; r++) {
        for (let c = -1; c <= 7; c++) {
            const rr = row + r, cc = col + c;
            if (rr < 0 || cc < 0 || rr >= modules.length || cc >= modules.length) continue;
            if (r >= 0 && r < 7 && c >= 0 && c < 7) {
                modules[rr][cc] = pattern[r][c];
            } else {
                modules[rr][cc] = 0;
            }
            reserved[rr][cc] = 1;
        }
    }
}

function placeAlignment(modules, reserved, row, col) {
    for (let r = -2; r <= 2; r++) {
        for (let c = -2; c <= 2; c++) {
            const rr = row + r, cc = col + c;
            if (rr < 0 || cc < 0 || rr >= modules.length || cc >= modules.length) continue;
            if (reserved[rr][cc]) return; // Overlaps with finder
        }
    }

    for (let r = -2; r <= 2; r++) {
        for (let c = -2; c <= 2; c++) {
            const rr = row + r, cc = col + c;
            modules[rr][cc] = (Math.abs(r) === 2 || Math.abs(c) === 2 || (r === 0 && c === 0)) ? 1 : 0;
            reserved[rr][cc] = 1;
        }
    }
}

function getAlignmentPositions(version) {
    if (version === 1) return [];
    const positions = [
        [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34],
        [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50], [6, 30, 54],
        [6, 32, 58], [6, 34, 62], [6, 26, 46, 66], [6, 26, 48, 70], [6, 26, 50, 74],
        [6, 30, 54, 78], [6, 30, 56, 82], [6, 30, 58, 86], [6, 34, 62, 90],
        [6, 28, 50, 72, 94], [6, 26, 50, 74, 98], [6, 30, 54, 78, 102], [6, 28, 54, 80, 106],
        [6, 32, 58, 84, 110], [6, 30, 58, 86, 114], [6, 34, 62, 90, 118],
        [6, 26, 50, 74, 98, 122], [6, 30, 54, 78, 102, 126], [6, 26, 52, 78, 104, 130],
        [6, 30, 56, 82, 108, 134], [6, 34, 60, 86, 112, 138], [6, 30, 58, 86, 114, 142],
        [6, 34, 62, 90, 118, 146],
        [6, 30, 54, 78, 102, 126, 150], [6, 24, 50, 76, 102, 128, 154], [6, 28, 54, 80, 106, 132, 158],
        [6, 32, 58, 84, 110, 136, 162], [6, 26, 54, 82, 110, 138, 166], [6, 30, 58, 86, 114, 142, 170]
    ];
    return positions[version - 1] || [];
}

// Byte mode encoding
function encodeByteMode(bytes, version) {
    const totalDataCodewords = getDataCodewords(version);

    const bitStream = [];

    // Mode indicator (0100 = byte mode)
    bitStream.push(0, 1, 0, 0);

    // Character count (8 bits for v1-9, 16 bits for v10+)
    const countBits = version <= 9 ? 8 : 16;
    for (let i = countBits - 1; i >= 0; i--) {
        bitStream.push((bytes.length >> i) & 1);
    }

    // Data
    for (const b of bytes) {
        for (let i = 7; i >= 0; i--) {
            bitStream.push((b >> i) & 1);
        }
    }

    // Terminator (up to 4 zeros)
    const totalBits = totalDataCodewords * 8;
    for (let i = 0; i < 4 && bitStream.length < totalBits; i++) {
        bitStream.push(0);
    }

    // Pad to byte boundary
    while (bitStream.length % 8 !== 0) {
        bitStream.push(0);
    }

    // Pad codewords
    const padBytes = [0xEC, 0x11];
    let padIdx = 0;
    while (bitStream.length < totalBits) {
        for (let i = 7; i >= 0; i--) {
            bitStream.push((padBytes[padIdx] >> i) & 1);
        }
        padIdx = (padIdx + 1) % 2;
    }

    // Convert to bytes
    const codewords = [];
    for (let i = 0; i < bitStream.length; i += 8) {
        let byte = 0;
        for (let j = 0; j < 8; j++) {
            byte = (byte << 1) | (bitStream[i + j] || 0);
        }
        codewords.push(byte);
    }

    return codewords;
}

// Reed-Solomon error correction
function generateEC(data, version) {
    const ecInfo = getECInfo(version);
    const result = [];

    let dataIdx = 0;
    for (const block of ecInfo.blocks) {
        for (let b = 0; b < block.count; b++) {
            const blockData = data.slice(dataIdx, dataIdx + block.dataCodewords);
            dataIdx += block.dataCodewords;
            const ec = reedSolomon(blockData, ecInfo.ecPerBlock);
            result.push({ data: blockData, ec });
        }
    }

    return result;
}

function interleave(dataCodewords, blocks, version) {
    const result = [];

    // Interleave data
    const maxDataLen = Math.max(...blocks.map(b => b.data.length));
    for (let i = 0; i < maxDataLen; i++) {
        for (const block of blocks) {
            if (i < block.data.length) result.push(block.data[i]);
        }
    }

    // Interleave EC
    const ecLen = blocks[0].ec.length;
    for (let i = 0; i < ecLen; i++) {
        for (const block of blocks) {
            if (i < block.ec.length) result.push(block.ec[i]);
        }
    }

    return result;
}

// GF(256) operations for Reed-Solomon
const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);

(function initGF() {
    let x = 1;
    for (let i = 0; i < 255; i++) {
        GF_EXP[i] = x;
        GF_LOG[x] = i;
        x = x << 1;
        if (x >= 256) x ^= 0x11D;
    }
    for (let i = 255; i < 512; i++) {
        GF_EXP[i] = GF_EXP[i - 255];
    }
})();

function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function reedSolomon(data, ecCount) {
    // Generate generator polynomial
    let gen = [1];
    for (let i = 0; i < ecCount; i++) {
        const newGen = new Array(gen.length + 1).fill(0);
        for (let j = 0; j < gen.length; j++) {
            newGen[j] ^= gen[j];
            newGen[j + 1] ^= gfMul(gen[j], GF_EXP[i]);
        }
        gen = newGen;
    }

    // Divide
    const result = new Array(ecCount).fill(0);
    const msg = [...data, ...result];

    for (let i = 0; i < data.length; i++) {
        const coef = msg[i];
        if (coef !== 0) {
            for (let j = 0; j < gen.length; j++) {
                msg[i + j] ^= gfMul(gen[j], coef);
            }
        }
    }

    return msg.slice(data.length);
}

// EC capacity tables (for EC level M = 1)
function getDataCodewords(version) {
    const table = [0, 16, 28, 44, 64, 86, 108, 124, 154, 182, 216, 254, 290, 334, 365, 415, 453, 507, 563, 627,
        669, 714, 782, 860, 914, 1000, 1062, 1128, 1193, 1267, 1373, 1455, 1541, 1631, 1725, 1812, 1914, 1992, 2102, 2216, 2334];
    return table[version] || table[1];
}

function getECInfo(version) {
    // EC level M block structure: [ecPerBlock, [{count, dataCodewords}, ...]]
    const table = {
        1: { ecPerBlock: 10, blocks: [{ count: 1, dataCodewords: 16 }] },
        2: { ecPerBlock: 16, blocks: [{ count: 1, dataCodewords: 28 }] },
        3: { ecPerBlock: 26, blocks: [{ count: 1, dataCodewords: 44 }] },
        4: { ecPerBlock: 18, blocks: [{ count: 2, dataCodewords: 32 }] },
        5: { ecPerBlock: 24, blocks: [{ count: 2, dataCodewords: 43 }] },
        6: { ecPerBlock: 16, blocks: [{ count: 4, dataCodewords: 27 }] },
        7: { ecPerBlock: 18, blocks: [{ count: 4, dataCodewords: 31 }] },
        8: { ecPerBlock: 22, blocks: [{ count: 2, dataCodewords: 38 }, { count: 2, dataCodewords: 39 }] },
        9: { ecPerBlock: 22, blocks: [{ count: 3, dataCodewords: 36 }, { count: 2, dataCodewords: 37 }] },
        10: { ecPerBlock: 26, blocks: [{ count: 4, dataCodewords: 43 }, { count: 1, dataCodewords: 44 }] },
    };
    return table[version] || table[1];
}

// Format info
function placeFormatInfo(modules, ecLevel, mask, size) {
    const formatBits = getFormatBits(ecLevel, mask);

    // Around top-left finder
    const positions1 = [
        [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
        [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8]
    ];

    // Around other finders
    const positions2 = [
        [size - 1, 8], [size - 2, 8], [size - 3, 8], [size - 4, 8], [size - 5, 8], [size - 6, 8], [size - 7, 8],
        [8, size - 8], [8, size - 7], [8, size - 6], [8, size - 5], [8, size - 4], [8, size - 3], [8, size - 2], [8, size - 1]
    ];

    for (let i = 0; i < 15; i++) {
        const bit = (formatBits >> (14 - i)) & 1;
        const [r1, c1] = positions1[i];
        modules[r1][c1] = bit;
        const [r2, c2] = positions2[i];
        modules[r2][c2] = bit;
    }
}

function getFormatBits(ecLevel, mask) {
    const data = (ecLevel << 3) | mask;
    let bits = data << 10;

    // Divide by generator polynomial x^10 + x^8 + x^5 + x^4 + x^2 + x + 1
    const gen = 0x537;
    for (let i = 4; i >= 0; i--) {
        if (bits & (1 << (i + 10))) {
            bits ^= gen << i;
        }
    }

    const result = (data << 10) | bits;
    return result ^ 0x5412; // XOR with mask pattern
}

function placeVersionInfo(modules, version, size) {
    let data = version;
    let bits = version << 12;
    const gen = 0x1F25;

    for (let i = 5; i >= 0; i--) {
        if (bits & (1 << (i + 12))) {
            bits ^= gen << i;
        }
    }

    const info = (version << 12) | bits;

    for (let i = 0; i < 18; i++) {
        const bit = (info >> i) & 1;
        const row = Math.floor(i / 3);
        const col = size - 11 + (i % 3);
        modules[row][col] = bit;
        modules[col][row] = bit;
    }
}

// Generate SVG from QR modules
export function qrToSvg(text, options = {}) {
    const { modules, size } = generateQR(text);
    const margin = options.margin ?? 4;
    const moduleSize = options.moduleSize ?? 1;
    const totalSize = (size + margin * 2) * moduleSize;
    const dark = options.dark || '#1a1a2e';
    const light = options.light || '#ffffff';

    let rects = '';
    for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
            if (modules[r][c]) {
                const x = (c + margin) * moduleSize;
                const y = (r + margin) * moduleSize;
                rects += `<rect x="${x}" y="${y}" width="${moduleSize}" height="${moduleSize}" fill="${dark}"/>`;
            }
        }
    }

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalSize} ${totalSize}" width="${options.width || 400}" height="${options.height || 400}">
<rect width="${totalSize}" height="${totalSize}" fill="${light}"/>
${rects}
</svg>`;
}

// Generate data URI from SVG
export function qrToDataUri(text, options = {}) {
    const svg = qrToSvg(text, options);
    const encoded = btoa(svg);
    return `data:image/svg+xml;base64,${encoded}`;
}
