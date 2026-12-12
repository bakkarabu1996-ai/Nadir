// Injected into a YouTube watch page. Samples the video every 0.1 s, detects hard cuts and motion.
window.__results = window.__results || {};
window.__analyze = async (start, len, step = 0.1) => {
  const v = document.querySelector('video'); v.pause(); v.muted = true;
  const c = document.createElement('canvas'); c.width = 48; c.height = 27;
  const x = c.getContext('2d', { willReadFrequently: true });
  const seek = t => new Promise(r => { const h = () => { v.removeEventListener('seeked', h); r(); }; v.addEventListener('seeked', h); v.currentTime = t; });
  let prev = null; const ds = [];
  for (let t = start; t <= start + len + 1e-6; t += step) {
    await seek(t); x.drawImage(v, 0, 0, 48, 27);
    const d = x.getImageData(0, 0, 48, 27).data; const g = new Float32Array(d.length / 4);
    for (let i = 0, j = 0; i < d.length; i += 4, j++) g[j] = (d[i] + d[i + 1] + d[i + 2]) / 3;
    if (prev) { let s = 0; for (let i = 0; i < g.length; i++) s += Math.abs(g[i] - prev[i]); ds.push([t, s / g.length]); }
    prev = g;
  }
  const vals = ds.map(d => d[1]).sort((a, b) => a - b); const med = vals[Math.floor(vals.length / 2)];
  const cuts = [];
  for (let i = 0; i < ds.length; i++) {
    const w = ds.slice(Math.max(0, i - 5), i).concat(ds.slice(i + 1, i + 6)).map(d => d[1]).sort((a, b) => a - b);
    const local = w[Math.floor(w.length / 2)] || 0;
    if (ds[i][1] > Math.max(40, local * 2.5) && (!cuts.length || ds[i][0] - cuts[cuts.length - 1] > 0.25)) cuts.push(+ds[i][0].toFixed(1));
  }
  const still = ds.filter(d => d[1] < 1.5).length / ds.length;
  return { dur: Math.round(v.duration), start, len, cuts: cuts.length, avgShot: +(len / (cuts.length + 1)).toFixed(2), medianMotion: +med.toFixed(1), stillShare: +still.toFixed(2), cutTimes: cuts };
};
window.__run = (key, start, len) => { window.__results[key] = 'running'; __analyze(start, len).then(r => window.__results[key] = r).catch(e => window.__results[key] = 'ERR ' + e); };
