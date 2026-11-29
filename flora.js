/*
  Ilustrasi bunga untuk undangan Asa & Amrizal (digambar sendiri, SVG). v4: rangkaian rustic nasturtium.
  Mengikuti moodboard dekor: bunga dominan putih, aksen pink, blush, oranye, karamel,
  daun hijau zaitun. Tanpa daun pisang dan kelapa.
*/
window.FLORA = (() => {
  const NS = "http://www.w3.org/2000/svg";
  const W = { zaitun: "#495A0A", zaitun2: "#6E7F2A", zaitun3: "#8A9A45", karamel: "#D28952", pink: "#E45283",
    blush: "#FBCDD0", oranye: "#D25E11", putih: "#F7F5EF", putih2: "#E9E4D8", emas: "#D2AC5A" };
  const el = (tag, at = {}, induk) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); if (induk) induk.appendChild(e); return e; };
  // Pembungkus: posisi di luar, isi di dalam (.pop) dengan pangkal di (0,0)
  // Lapisan: luar (posisi) > ayun (goyang terus-menerus) > pop (animasi mekar). Pangkal semua di (0,0).
  const tempat = (induk, x, y, s, r, kelas) => {
    const luar = el("g", { transform: `translate(${x} ${y}) rotate(${r}) scale(${s})` }, induk);
    const ayun = el("g", { class: "ayun " + kelas.split(" ")[0] }, luar);
    return el("g", { class: "pop " + kelas }, ayun);
  };

  function lili(induk, x, y, s = 1, r = 0, garis = false) {
    const g = tempat(induk, x, y, s, r, "bunga lili");
    const P = "M0 0 C 20 -14 27 -52 8 -86 C 3 -94 -3 -94 -8 -86 C -27 -52 -20 -14 0 0Z";
    const gaya = garis ? `fill:none;stroke:${W.putih};stroke-width:1.3` : `fill:${W.putih};stroke:${W.putih2};stroke-width:.8`;
    for (let i = 0; i < 6; i++) {
      const kg = el("g", { transform: `rotate(${i * 60 + 30})`, class: "kl" }, g);
      el("path", { d: P, style: gaya, class: "garis" }, kg);
      el("path", { d: "M0 -6 C 2 -30 3 -55 1 -78", style: `fill:none;stroke:${garis ? W.putih : W.blush};stroke-width:${garis ? 1 : 1.6};opacity:${garis ? .8 : .9}`, class: "garis" }, kg);
      if (!garis) for (let j = 0; j < 3; j++) el("circle", { cx: (j % 2 ? 2.5 : -2.5), cy: -18 - j * 8, r: 1.3, style: `fill:${W.pink};opacity:.7` }, kg);
    }
    for (let i = 0; i < 6; i++) {
      const a = (i * 60) * Math.PI / 180, ex = Math.cos(a) * 30, ey = Math.sin(a) * 30;
      el("path", { d: `M0 0 Q ${ex * .4} ${ey * .4 - 6} ${ex} ${ey}`, style: `fill:none;stroke:${garis ? W.putih : W.zaitun3};stroke-width:1`, class: "garis putik" }, g);
      el("ellipse", { cx: ex, cy: ey, rx: 4, ry: 2, transform: `rotate(${i * 60} ${ex} ${ey})`, style: `fill:${garis ? "none" : W.karamel};stroke:${garis ? W.putih : "none"}`, class: "putik" }, g);
    }
    return g;
  }
  function kuncupLili(induk, x, y, s = 1, r = 0, garis = false) {
    const g = tempat(induk, x, y, s, r, "bunga kuncup");
    el("path", { d: "M0 0 C 9 -20 9 -62 0 -84 C -9 -62 -9 -20 0 0Z", style: garis ? `fill:none;stroke:${W.putih};stroke-width:1.3` : `fill:${W.putih};stroke:${W.putih2}`, class: "garis kl" }, g);
    el("path", { d: "M0 -4 C 3 -30 3 -55 0 -80", style: `fill:none;stroke:${garis ? W.putih : W.zaitun3};stroke-width:1;opacity:.7`, class: "garis" }, g);
    return g;
  }
  function anggrek(induk, x, y, s = 1, r = 0) {
    const g = tempat(induk, x, y, s, r, "bunga anggrek");
    const sepal = "M0 0 C -9 -10 -10 -30 0 -40 C 10 -30 9 -10 0 0Z";
    [0, 128, -128].forEach((a) => el("path", { d: sepal, transform: `rotate(${a})`, style: `fill:${W.putih};stroke:${W.putih2};stroke-width:.8`, class: "kl" }, g));
    const kelopak = "M0 0 C -6 -20 -40 -36 -46 -14 C -50 4 -20 8 0 0Z";
    el("path", { d: kelopak, style: `fill:${W.putih};stroke:${W.putih2};stroke-width:.8`, class: "kl" }, g);
    el("path", { d: kelopak, transform: "scale(-1 1)", style: `fill:${W.putih};stroke:${W.putih2};stroke-width:.8`, class: "kl" }, g);
    el("path", { d: "M-8 2 C -11 15 -4 24 0 24 C 4 24 11 15 8 2 C 4 7 -4 7 -8 2Z", style: `fill:${W.pink}`, class: "kl" }, g);
    el("circle", { cy: -3, r: 3.5, style: `fill:#F2D15A`, class: "putik" }, g);
    return g;
  }
  function antu(induk, x, y, s = 1, r = 0, warna = W.oranye) {
    const g = tempat(induk, x, y, s, r, "bunga antu");
    el("path", { d: "M0 0 L0 -22", style: `stroke:${W.zaitun2};stroke-width:2.5` }, g);
    el("path", { d: "M0 -22 C -8 -14 -30 -12 -34 -30 C -38 -50 -14 -66 0 -84 C 14 -66 38 -50 34 -30 C 30 -12 8 -14 0 -22Z", style: `fill:${warna}`, class: "kl" }, g);
    el("path", { d: "M0 -24 L0 -80 M0 -40 C -10 -38 -22 -34 -28 -30 M0 -40 C 10 -38 22 -34 28 -30 M0 -56 C -8 -54 -16 -50 -22 -46 M0 -56 C 8 -54 16 -50 22 -46", style: "fill:none;stroke:rgba(0,0,0,.16);stroke-width:1" }, g);
    el("path", { d: "M-24 -42 C -18 -56 -10 -64 -6 -68", style: "fill:none;stroke:rgba(255,255,255,.4);stroke-width:2.5;stroke-linecap:round" }, g);
    el("path", { d: "M0 -26 C 6 -40 12 -52 14 -66", style: `fill:none;stroke:#F2E3B8;stroke-width:5;stroke-linecap:round`, class: "putik" }, g);
    return g;
  }
  function mawar(induk, x, y, s = 1, r = 0, luar = W.blush, dalam = W.pink) {
    const g = tempat(induk, x, y, s, r, "bunga mawar");
    const kp = (p, l) => `M0 0 C ${-l*p} ${-l*.25} ${-l*p*.9} ${-l*.85} 0 ${-l} C ${l*p*.9} ${-l*.85} ${l*p} ${-l*.25} 0 0Z`;
    [[8, 30, .62, luar, 0], [6, 22, .6, luar, 25], [5, 14, .62, dalam, 10]].forEach(([n, l, p, w, off], li) => {
      for (let i = 0; i < n; i++) el("path", { d: kp(p, l), transform: `rotate(${off + i * 360 / n})`, style: `fill:${w};stroke:rgba(120,40,60,.25);stroke-width:.7`, class: "kl l" + li }, g);
    });
    el("circle", { r: 4, style: `fill:${dalam}`, class: "putik" }, g);
    return g;
  }
  function monstera(induk, x, y, s = 1, r = 0) {
    const g = tempat(induk, x, y, s, r, "daun monstera");
    el("path", { d: "M0 0 L0 -14", style: `stroke:${W.zaitun2};stroke-width:3` }, g);
    let d = "M0 -14 C -46 -18 -66 -70 -34 -108 C -18 -124 18 -124 34 -108 C 66 -70 46 -18 0 -14Z";
    [[-1, -40], [-1, -62], [-1, -84], [1, -36], [1, -58], [1, -82]].forEach(([sisi, yy]) => {
      const tepi = sisi * (yy > -50 ? 52 : yy > -75 ? 58 : 50);
      d += ` M${tepi} ${yy - 3} L${sisi * 12} ${yy + 4} L${tepi} ${yy + 5}Z`;
    });
    d += " M-14 -60 a4 7 0 1 0 0.1 0Z M14 -74 a4 7 0 1 0 0.1 0Z";
    el("path", { d, style: `fill:${W.zaitun};fill-rule:evenodd` }, g);
    el("path", { d: "M0 -16 C 2 -50 2 -86 0 -116", style: `fill:none;stroke:${W.zaitun3};stroke-width:1.4` }, g);
    return g;
  }
  function palem(induk, x, y, s = 1, r = 0) {
    const g = tempat(induk, x, y, s, r, "daun palem");
    const P0 = [0, 0], P1 = [14, -70], P2 = [0, -140];
    el("path", { d: `M0 0 Q 14 -70 0 -140`, style: `fill:none;stroke:${W.zaitun2};stroke-width:2.2` }, g);
    for (let i = 2; i <= 16; i++) {
      const t = i / 17, u = 1 - t;
      const px = u*u*P0[0] + 2*u*t*P1[0] + t*t*P2[0], py = u*u*P0[1] + 2*u*t*P1[1] + t*t*P2[1];
      const pj = 34 * Math.sin(Math.PI * (t * .9 + .05));
      [-1, 1].forEach((sisi) => {
        const a = sisi * (58 - t * 20);
        el("path", { d: `M0 0 C ${pj * .3} -3 ${pj * .7} -3 ${pj} 0 C ${pj * .7} 2 ${pj * .3} 2 0 0Z`, transform: `translate(${px} ${py}) rotate(${-90 + a})`, style: `fill:${i % 2 ? W.zaitun : W.zaitun2}` }, g);
      });
    }
    return g;
  }
  function daunLili(induk, x, y, s = 1, r = 0, garis = false) {
    const g = tempat(induk, x, y, s, r, "daun");
    el("path", { d: "M0 0 C 6 -30 10 -70 2 -110 C -8 -70 -8 -30 0 0Z", style: garis ? `fill:none;stroke:${W.putih};stroke-width:1.2` : `fill:${W.zaitun2}`, class: "garis" }, g);
    return g;
  }
  function pengisi(induk, x, y, s = 1, r = 0, warna = W.putih) {
    const g = tempat(induk, x, y, s, r, "bunga pengisi");
    const titik = [[0, -30], [-10, -24], [9, -22], [-4, -38], [12, -34], [-14, -34], [4, -16]];
    titik.forEach(([tx, ty]) => {
      el("path", { d: `M0 0 Q ${tx * .5} ${ty * .6} ${tx} ${ty}`, style: `fill:none;stroke:${W.zaitun3};stroke-width:.8` }, g);
      el("circle", { cx: tx, cy: ty, r: 3.2, style: `fill:${warna}`, class: "putik" }, g);
    });
    return g;
  }

  // ---------- Bunga rustic (v4): nasturtium, daun bundar, baby's breath ----------
  // Warna mengikuti lukisan Prang: oranye, merah tua, peach, kuning; daun hijau lumut.
  Object.assign(W, { nOranye: "#D9531E", nMerah: "#9E1B1F", nMerahTua: "#5E0F16", nPeach: "#EBA57E", nKuning: "#E9A626", nKrem: "#F2E6CF",
    daunA: "#5E6E33", daunB: "#7D8C46", daunC: "#3E4A22", uratDaun: "#A9B46C", batang: "#6E7B3C" });
  function nasturtium(induk, x, y, s = 1, r = 0, warna = W.nOranye, tua = W.nMerahTua) {
    const g = tempat(induk, x, y, s, r, "bunga nasturtium");
    el("path", { d: "M0 0 C 6 -10 4 -26 -4 -34", style: `fill:none;stroke:${W.batang};stroke-width:3;stroke-linecap:round` }, g);
    const kep = el("g", { transform: "translate(-4 -40)" }, g);
    el("path", { d: "M0 0 C 10 4 26 2 34 -8", style: `fill:none;stroke:${warna};stroke-width:5;stroke-linecap:round;opacity:.85` }, kep);
    for (let i = 0; i < 5; i++) {
      const kg = el("g", { transform: `rotate(${i * 72 - 90})`, class: "kl" }, kep);
      el("path", { d: "M0 0 C 10 -6 22 -6 28 2 C 34 10 30 22 20 24 C 12 26 4 16 0 0Z", style: `fill:${warna};stroke:${tua};stroke-width:.6;stroke-opacity:.35` }, kg);
      el("path", { d: "M2 2 L 14 6 M2 2 L 12 12 M2 2 L 18 0", style: `stroke:${tua};stroke-width:1.4;opacity:.55;stroke-linecap:round` }, kg);
    }
    el("circle", { r: 4.5, style: `fill:${W.nKuning}`, class: "putik" }, kep);
    el("circle", { r: 2, style: `fill:${tua}`, class: "putik" }, kep);
    return g;
  }
  function daunBundar(induk, x, y, s = 1, r = 0, warna = W.daunA) {
    const g = tempat(induk, x, y, s, r, "daun bundar");
    el("path", { d: "M0 0 C 2 -14 2 -26 0 -36", style: `fill:none;stroke:${W.batang};stroke-width:2.4` }, g);
    const d = el("g", { transform: "translate(0 -60)" }, g);
    el("path", { d: "M0 -27 C 12 -29 25 -20 27 -6 C 30 8 22 22 8 26 C -6 30 -22 24 -27 10 C -31 -4 -24 -22 -10 -27 C -6 -28 -3 -27 0 -27Z", style: `fill:${warna}` }, d);
    for (let i = 0; i < 9; i++) { const a = i * 40 * Math.PI / 180; el("path", { d: `M0 0 L ${Math.cos(a) * 24} ${Math.sin(a) * 24}`, style: `stroke:${W.uratDaun};stroke-width:.9;opacity:.6` }, d); }
    el("circle", { r: 2, style: `fill:${W.uratDaun}` }, d);
    return g;
  }
  let benih = 11;
  const acak = () => { benih = (benih * 16807) % 2147483647; return (benih - 1) / 2147483646; };
  function babyBreath(induk, x, y, s = 1, r = 0) {
    const g = tempat(induk, x, y, s, r, "bunga pengisi");
    for (let i = 0; i < 7; i++) {
      const ex = (acak() - .5) * 50, ey = -40 - acak() * 40;
      el("path", { d: `M0 0 Q ${ex * .3} ${ey * .5} ${ex} ${ey}`, style: `fill:none;stroke:${W.uratDaun};stroke-width:.8` }, g);
      for (let j = 0; j < 5; j++) el("circle", { cx: ex + (acak() - .5) * 12, cy: ey + (acak() - .5) * 12, r: 1.6 + acak() * 1.6, style: `fill:${W.nKrem}`, class: "putik" }, g);
    }
    return g;
  }
  // Rangkaian sudut: menjulur ke "atas" dari pangkal (0,0); r memutar arah. varian 0/1 = susunan warna.
  function rangkaian(induk, x, y, s = 1, r = 0, varian = 0) {
    const g = el("g", { transform: `translate(${x} ${y}) rotate(${r}) scale(${s})`, class: "rangkaian" }, induk);
    const a = el("g", { class: "angin" }, g); // lapisan goyang seluruh rangkaian
    daunBundar(a, -12, 6, 1.15, -36, W.daunC); daunBundar(a, 18, 4, 1.05, 28, W.daunA); daunBundar(a, 2, 0, .85, -4, W.daunB);
    babyBreath(a, -26, -10, 1.05, -28); babyBreath(a, 26, -6, .95, 24);
    const w = varian ? [W.nMerah, W.nPeach, W.nKuning] : [W.nOranye, W.nMerah, W.nPeach];
    nasturtium(a, -26, -42, 1, -22, w[0]);
    nasturtium(a, 24, -60, .9, 18, w[1]);
    nasturtium(a, -2, -88, .78, 4, w[2], W.nMerahTua);
    return g;
  }
  // Ilustrasi garis lili seperti di halaman sampul moodboard
  function liliGaris(induk, x, y, s = 1, r = 0) {
    const g = el("g", { transform: `translate(${x} ${y}) rotate(${r}) scale(${s})`, class: "lili-garis" }, induk);
    const a = el("g", { class: "angin" }, g);
    el("path", { d: "M0 0 C 20 -60 30 -110 70 -170", style: `fill:none;stroke:${W.putih};stroke-width:1.4`, class: "garis" }, a);
    el("path", { d: "M30 -100 C 50 -120 70 -130 100 -132", style: `fill:none;stroke:${W.putih};stroke-width:1.2`, class: "garis" }, a);
    daunLili(a, 14, -40, .7, -50, true); daunLili(a, 20, -70, .6, 40, true); daunLili(a, 44, -130, .5, -60, true);
    lili(a, 70, -170, .75, 20, true);
    lili(a, 100, -132, .55, 70, true);
    kuncupLili(a, 52, -150, .55, -20, true);
    kuncupLili(a, 40, -120, .45, -50, true);
    return g;
  }
  return { W, el, lili, kuncupLili, anggrek, antu, mawar, monstera, palem, daunLili, pengisi, nasturtium, daunBundar, babyBreath, rangkaian, liliGaris };
})();
