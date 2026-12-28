// Dieser Leser ist nur für die zwei nach Größe und Git-ID geprüften
// unkomprimierten CNES-Testdateien gedacht. Kein allgemeiner TIFF-Parser.
const revision = '0bfcdf0491a6fbb286606ab21399d65c921792dd'
const baseURL = 'https://raw.githubusercontent.com/CNES/cars/' + revision + '/tests/data/'
const sources = [
  ['input/phr_gizeh/srtm_dir/N29E031_KHEOPS.tif', 65258, 'd3be3b8c3d451bc144efb970d83141507766ce71'],
  ['ref_output/dsm_test_surface_modeling_gizeh_res4.tif', 524687, 'dbba726fae3d318d491ae11961829b6a00e7bf2f']
]

export function decode(buffer) {
  const view = new DataView(buffer)
  const u16 = i => view.getUint16(i, true), u32 = i => view.getUint32(i, true)
  if (u16(0) !== 0x4949 || u16(2) !== 42) throw Error('TIFF-Kopf ungültig')
  const dir = u32(4), tags = {}
  for (let k = 0; k < u16(dir); k++) {
    const p = dir + 2 + 12*k, tag = u16(p), type = u16(p+2), n = u32(p+4)
    if (![3,4].includes(type)) continue
    const bytes = type === 3 ? 2 : 4, read = type === 3 ? u16 : u32
    const start = n * bytes <= 4 ? p + 8 : u32(p + 8)
    tags[tag] = n === 1 ? read(start) : Array.from({length:n}, (_, i) => read(start + i*bytes))
  }
  const w = tags[256], h = tags[257], z = new Float64Array(w*h)
  if (tags[259] !== 1 || tags[277] !== 1) throw Error('Unerwartetes Rasterformat')
  if (w === 180 && h === 180 && tags[258] === 16 && tags[339] === 2) {
    const rows = tags[278]
    for (let p = 0; p < z.length; p++) {
      const strip = Math.floor(p / (w*rows))
      z[p] = view.getInt16(tags[273][strip] + 2*(p % (w*rows)), true)
      if (z[p] === -32768) throw Error('Fehlender Wert im Suchgebiet')
    }
  } else if (w === 265 && h === 245 && tags[258] === 32 && tags[339] === 3) {
    const tw = tags[322], th = tags[323]
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const tile = Math.floor(y / th) * Math.ceil(w / tw) + Math.floor(x / tw)
        const offset = tags[324][tile] + 4*((y % th)*tw + x % tw)
        const v = view.getFloat32(offset, true)
        z[y*w+x] = v === -32768 ? NaN : v
      }
    }
  } else throw Error('Unbekannte Rastergröße oder Datentyp')
  return {w,h,z}
}

export async function readInputs() {
  const {createHash} = await import('node:crypto')
  return Promise.all(sources.map(async ([path, size, id]) => {
    const response = await fetch(baseURL + path, {signal: AbortSignal.timeout(30000)})
    if (!response.ok) throw Error('Download fehlgeschlagen: ' + path + ' · HTTP ' + response.status)
    const buffer = await response.arrayBuffer()
    const hash = createHash('sha1').update('blob ' + size + '\0').update(new Uint8Array(buffer)).digest('hex')
    if (buffer.byteLength !== size || hash !== id) throw Error('Quelldatei weicht ab: ' + path)
    return decode(buffer)
  }))
}
