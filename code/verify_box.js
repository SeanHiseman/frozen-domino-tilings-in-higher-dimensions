// Second check, by blocks instead of walks: every unit square and every 2x2x2 block of the box.   usage: node verify_box.js file.json ...
const fs = require('fs');
for (const f of process.argv.slice(2)) {
  const o = JSON.parse(fs.readFileSync(f)), D = o.box, d = D.length, mul = Array(d).fill(1); for (let k = d-2; k >= 0; k--) mul[k] = mul[k+1]*D[k+1];
  const N = mul[0]*D[0], id = c => c.reduce((s, x, k) => s + x*mul[k], 0), mate = new Int32Array(N).fill(-1);
  for (const [a, b] of o.dominoes) {
    const df = a.map((x, k) => Math.abs(x-b[k])).reduce((s, x) => s+x, 0); if (df !== 1 || [...a, ...b].some((x, k) => x < 0 || x >= D[k % d])) throw 'bad domino';
    const i = id(a), j = id(b); if (mate[i] >= 0 || mate[j] >= 0) throw 'overlap'; mate[i] = j; mate[j] = i;
  }
  if (mate.includes(-1)) throw 'hole';
  let sq = 0, flips = 0, cubes = 0, trits = 0, most = 0; const c = Array(d);
  for (let i = 0; i < N; i++) {
    for (let k = 0, r = i; k < d; k++) { c[k] = Math.floor(r/mul[k]); r %= mul[k]; }
    for (let p = 0; p < d; p++) if (c[p]+1 < D[p]) for (let q = p+1; q < d; q++) if (c[q]+1 < D[q]) {
      const s = [i, i+mul[p], i+mul[q], i+mul[p]+mul[q]]; sq++; if (s.every(x => s.includes(mate[x]))) flips++;
      for (let r = q+1; r < d; r++) if (c[r]+1 < D[r]) {
        const v = [...s, ...s.map(x => x+mul[r])]; cubes++; const inn = v.filter(x => v.includes(mate[x])); most = Math.max(most, inn.length/2);
        for (let z = 0; z < 4; z++) { const w = v.filter((_, y) => y !== z && y !== 7-z); if (w.every(x => w.includes(mate[x]))) trits++; }   // block without two opposite corners, tiled by three dominoes
      }
    }
  }
  console.log(f, D.join('x'), 'squares', sq, 'flips', flips, 'blocks', cubes, 'trits', trits, 'most dominoes in a block', most);
}
