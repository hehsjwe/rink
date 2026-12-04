// Encode packed PNG maps to KTX2 (Basis Universal) for the GPU.
// Usage: node tools/encode_ktx2.mjs <in.png> <out.ktx2> <color|data> [uastc|etc1s]
//   color: RGB is sRGB albedo (sRGB transfer, perceptual), A linear height
//   data:  linear data (normal XY, roughness, AO): UASTC with Zstandard, no sRGB
import { encodeToKTX2 } from 'ktx2-encoder';
import { PNG } from 'pngjs';
import fs from 'fs';
const [, , inp, out, kind = 'data', mode = kind === 'color' ? 'etc1s' : 'uastc'] = process.argv;
const imageDecoder = async (buf) => { const p = PNG.sync.read(Buffer.from(buf)); return { data: new Uint8Array(p.data.buffer, p.data.byteOffset, p.data.length), width: p.width, height: p.height }; };
const uastc = mode === 'uastc';
const t = Date.now();
const ktx = await encodeToKTX2(new Uint8Array(fs.readFileSync(inp)), {
  isUASTC: uastc, needSupercompression: uastc, rdoQualityLevel: uastc ? Number(process.env.RDO ?? 1.0) : undefined,
  qualityLevel: uastc ? undefined : 230, generateMipmap: true,
  isPerceptual: kind === 'color', isSetKTX2SRGBTransferFunc: kind === 'color', imageDecoder,
});
fs.writeFileSync(out, ktx);
console.log(out, mode, (ktx.length / 1024).toFixed(0) + ' KB', ((Date.now() - t) / 1000).toFixed(1) + ' s');
