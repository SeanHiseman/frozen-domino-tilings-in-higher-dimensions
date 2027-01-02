// Second check, by blocks: two copies of the period on a circle, every unit square and every 2x2x2 block.   usage: node verify_tube.js file.json ...
const fs = require('fs');
for (const f of process.argv.slice(2)) {
  const o = JSON.parse(fs.readFileSync(f)), M = 2*o.period, D = [...o.section, M], n = D.length, w = []; let N = 1; for (let k = 0; k < n; k++) { w.push(N); N *= D[k]; }
  const num = c => c.reduce((s, x, k) => s + (k === n-1 ? ((x % M) + M) % M : x)*w[k], 0), partner = new Array(N).fill(null);
  for (const [a, b] of o.dominoes) for (const t of [0, o.period]) {
    if (a.reduce((s, x, k) => s + (x-b[k])**2, 0) !== 1) throw 'bad domino';
    const i = num([...a.slice(0, -1), a[n-1]+t]), j = num([...b.slice(0, -1), b[n-1]+t]); if (partner[i] !== null || partner[j] !== null) throw 'overlap'; partner[i] = j; partner[j] = i;
  }
  if (partner.some(x => x === null)) throw 'hole';
  const at = (i, k) => Math.floor(i/w[k]) % D[k], up = (i, k) => at(i, k)+1 < D[k] ? i+w[k] : k === n-1 ? i-(M-1)*w[k] : -1;
  const tiled = s => s.every(x => s.includes(partner[x])); let squares = 0, flips = 0, blocks = 0, trits = 0; const flux = Array(M).fill(0);
  for (let i = 0; i < N; i++) {
    let parity = 0; for (let k = 0; k < n; k++) parity += at(i, k); if (partner[i] === up(i, n-1)) flux[at(i, n-1)] += parity % 2 ? -1 : 1;
    for (let p = 0; p < n; p++) for (let q = p+1; q < n; q++) {
      const a = up(i, p), b = up(i, q); if (a < 0 || b < 0) continue; const c = up(a, q); squares++; if (tiled([i, a, b, c])) flips++;
      for (let r = q+1; r < n; r++) { const low = [i, a, b, c], top = low.map(x => up(x, r)); if (top[0] < 0) continue; blocks++;
        for (let z = 0; z < 4; z++) if (tiled([...low.filter((_, y) => y !== z), ...top.filter((_, y) => y !== 3-z)])) trits++; }
    }
  }
  console.log(f, o.section.join('x'), 'squares', squares/2, 'flips', flips/2, 'blocks', blocks/2, 'trits', trits/2, 'flux', [...new Set(flux)].join(','));
}
