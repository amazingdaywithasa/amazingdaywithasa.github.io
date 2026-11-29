/*
  Animasi undangan Asa & Amrizal
  - GSAP 3.13 + ScrollTrigger, SplitText, DrawSVGPlugin, MorphSVGPlugin  github.com/greensock/GSAP
  - Lenis (scroll halus)                                                github.com/darkroomengineering/lenis
  - Sakura.js (kelopak berjatuhan)                                      github.com/jhammann/sakura
  - canvas-confetti                                                     github.com/catdad/canvas-confetti
*/
(() => {
  const F = window.FLORA;
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  // Animasi penuh untuk semua tamu, termasuk HP dengan pengaturan "kurangi gerakan" / hemat baterai
  // (keinginan pemilik undangan). Mode lembut hanya aktif lewat link dengan ?gerak=kurang.
  const hpKurangiGerak = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const tenang = /[?&]gerak=kurang\b/.test(location.search);
  const ada = typeof gsap !== "undefined";

  // 1. Gambar semua ilustrasi (juga untuk mode tanpa animasi)
  if (F) {
    // Warna sementara: daun lebih gelap/terang agar terlihat di atas latar zaitun; garis lili zaitun di latar gading
    const dengan = (ganti, fn) => { const asli = { ...F.W }; Object.assign(F.W, ganti); try { fn(); } finally { Object.assign(F.W, asli); } };
    // Tema rustic: di latar gelap daun dibuat lebih terang agar tetap terlihat; garis lili mengikuti warna latar
    const gelap = document.documentElement.getAttribute("data-tema") !== "terang";
    const DAUN_ZAITUN = { daunA: "#8C9A52", daunB: "#A3AE68", daunC: "#6F7F3C", uratDaun: "#C9D08E" };
    const GARIS_SAMPUL = gelap ? {} : { putih: "#2B3520" };
    dengan(GARIS_SAMPUL, () => $$("#cover svg.lili").forEach((s) => F.liliGaris(s, 10, 0, 1.25, 0)));
    dengan({ putih: gelap ? "#E3C47C" : "#2B3520" }, () => $$(".ayat svg.lili").forEach((s) => F.liliGaris(s, 10, 0, 1.25, 0)));
    dengan(DAUN_ZAITUN, () => {
      $$("#cover .rk-cover-ka").forEach((s) => F.rangkaian(s, 0, 0, 1.05, 0, 1));
      $$("#cover .rk-cover-ki").forEach((s) => F.rangkaian(s, 0, 0, 1.15, 0, 0));
      $$(".sambutan .rk-ki").forEach((s) => F.rangkaian(s, 0, 0, 1.1, 0, 0));
      $$(".sambutan .rk-ka").forEach((s) => F.rangkaian(s, 0, 0, 1.05, 0, 1));
      $$("svg.rk-lengkung").forEach((s) => {
        const R = 175;
        [-160, -125, -90, -55, -20].forEach((deg, i) => {
          const a = deg * Math.PI / 180, x = Math.cos(a) * R, y = Math.sin(a) * R + 10;
          F.rangkaian(s, x, y, i === 2 ? .6 : .52, deg + 90, i % 2);
        });
      });
    });
    $$("svg.rk-profil").forEach((s, i) => F.rangkaian(s, 0, 0, 1.1, 0, i % 2));
    $$("svg.rk-kartu").forEach((s, i) => F.rangkaian(s, 0, 0, 1.2, 0, (i + 1) % 2));
  }

  const pelanSakura = (sel) => {
    if (tenang || typeof Sakura === "undefined" || !document.querySelector(sel)) return null;
    try {
      return new Sakura(sel, { delay: 320, minSize: 9, maxSize: 15, fallSpeed: 1.1, colors: [
        { gradientColorStart: "rgba(247,245,239,.95)", gradientColorEnd: "rgba(233,228,216,.95)", gradientColorDegree: 120 },
        { gradientColorStart: "rgba(251,205,208,.95)", gradientColorEnd: "rgba(247,245,239,.9)", gradientColorDegree: 120 },
        { gradientColorStart: "rgba(228,82,131,.85)", gradientColorEnd: "rgba(251,205,208,.85)", gradientColorDegree: 120 },
        { gradientColorStart: "rgba(210,94,17,.8)", gradientColorEnd: "rgba(210,137,82,.85)", gradientColorDegree: 120 },
        { gradientColorStart: "rgba(227,196,124,.9)", gradientColorEnd: "rgba(251,248,242,.9)", gradientColorDegree: 120 }] });
    } catch (e) { return null; }
  };

  // Simpan titik pangkal tiap lapisan goyang sebelum animasi mekar mengecilkan isinya
  const asal = (g) => { try { const b = g.getBBox(); return b.width ? `${(-b.x / b.width) * 100}% ${(-b.y / b.height) * 100}%` : "50% 100%"; } catch (e) { return "50% 100%"; } };
  $$(".ayun, .angin, g.rangkaian").forEach((g) => { g.dataset.asal = asal(g); });

  // Mode cek (?cek=1): kotak info teknis untuk mendiagnosis animasi di HP. Tidak memuat data pribadi.
  if (/[?&]cek=1\b/.test(location.search)) {
    const kotak = document.createElement("pre");
    kotak.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:99;margin:0;padding:10px;font:12px/1.4 monospace;white-space:pre-wrap;background:rgba(0,0,0,.82);color:#fff;border-radius:10px";
    document.body.appendChild(kotak);
    let fps = 0, n = 0, t0 = performance.now();
    const hitung = () => { n++; const t = performance.now(); if (t - t0 >= 1000) { fps = n; n = 0; t0 = t; } requestAnimationFrame(hitung); };
    requestAnimationFrame(hitung);
    const tulis = () => {
      const g = document.querySelector("main .angin") || document.querySelector(".angin");
      const rot = g && ada ? (+gsap.getProperty(g, "rotation")).toFixed(1) : "-";
      kotak.textContent = [
        "versi anim: 11",
        "pengaturan HP kurangi gerakan: " + (hpKurangiGerak ? "YA (diabaikan, animasi tetap penuh)" : "tidak"),
        "mode animasi: " + (tenang ? "lembut (?gerak=kurang)" : "penuh"),
        "GSAP: " + (ada ? gsap.version : "TIDAK TERMUAT"),
        "frame/detik: " + fps,
        "lapisan angin: " + document.querySelectorAll(".angin").length + ", rotasi sekarang: " + rot + "°",
        "layar: " + innerWidth + "x" + innerHeight,
        (() => {
          const m = window.__musik, a = m && m.aktif();
          if (!a) return "musik: tidak ada";
          const kesalahan = a.error ? " | galat file " + a.error.code : "";
          return "musik: " + a.src.split("/").pop() + " | " + (a.paused ? "DIAM" : "MEMUTAR") + " | detik " + a.currentTime.toFixed(1) +
            " | volume " + a.volume.toFixed(2) + (a.muted ? " (BISU)" : "") + " | siap " + a.readyState + "/4" + kesalahan +
            (m.dimatikan() ? " | dimatikan tamu" : "") + (m.galat.length ? "\nditolak browser: " + m.galat.slice(-2).join(" / ") : "");
        })(),
        "browser: " + (navigator.userAgent.match(/(FBAN|Instagram|WhatsApp|Line|SamsungBrowser|CriOS|Chrome|Firefox|FxiOS|Version\/[\d.]+ Mobile.*Safari|Safari)[\/ ]?[\d.]*/) || ["?"])[0]
      ].join("\n");
    };
    setInterval(tulis, 500); tulis();
  }

  if (!ada || tenang) {
    window.setelahBuka = () => {}; window.bukaMulai = () => {}; window.amplopTerbuka = () => {}; window.ucapanBaru = () => {};
    // Mode lembut untuk HP dengan "kurangi gerakan" (mis. hemat baterai): hanya rangkaian bunga
    // yang bergoyang pelan dan kecil. Tanpa efek scroll, parallax, kelopak jatuh, atau teks melayang.
    if (ada) $$(".angin").forEach((g, i) => {
      const a = 2.5 + (i % 3) * .5, arah = i % 2 ? -1 : 1;
      gsap.set(g, { transformOrigin: g.dataset.asal || "50% 100%", rotation: -a * arah });
      gsap.to(g, { rotation: a * arah, duration: 4 + (i % 4) * .5, ease: "sine.inOut", repeat: -1, yoyo: true });
    });
    return;
  }
  gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, MorphSVGPlugin);

  // Titik pangkal (0,0) tiap elemen .pop sebagai pusat mekar
  const pangkal = (g) => { try { const b = g.getBBox(); return `${(-b.x / b.width) * 100}% ${(-b.y / b.height) * 100}%`; } catch (e) { return "50% 100%"; } };
  // Rangkaian bunga mekar: daun dulu, lalu bunga, kelopak satu per satu
  function mekar(svg, jeda = 0) {
    const tl = gsap.timeline({ delay: jeda });
    const items = $$(".pop", svg);
    const dauns = items.filter((g) => g.classList.contains("daun"));
    const bungas = items.filter((g) => g.classList.contains("bunga"));
    dauns.forEach((g, i) => tl.from(g, { scale: 0, rotation: i % 2 ? 25 : -25, transformOrigin: pangkal(g), duration: 1, ease: "back.out(1.6)" }, i * 0.07));
    bungas.forEach((g, i) => {
      const t = 0.35 + i * 0.09;
      tl.from(g, { scale: 0, rotation: -35, transformOrigin: pangkal(g), duration: .9, ease: "back.out(2.2)" }, t);
      const kl = $$(".kl", g);
      if (kl.length > 2) tl.from(kl, { scale: .2, opacity: 0, transformOrigin: "50% 100%", duration: .6, ease: "back.out(2)", stagger: .025 }, t + .15);
      if (g.classList.contains("kuncup")) {
        const p = g.querySelector("path");
        if (p) tl.from(p, { morphSVG: "M0 0 C 2 -20 2 -62 0 -84 C -2 -62 -2 -20 0 0Z", duration: .8, ease: "power2.out" }, t + .2);
      }
    });
    return tl;
  }
  const gambarLili = (svg, durasi = 2.6, jeda = 0) => gsap.timeline({ delay: jeda })
    .from($$(".garis", svg), { drawSVG: 0, duration: durasi, ease: "power2.inOut", stagger: .03 })
    .from($$("ellipse", svg), { scale: 0, transformOrigin: "50% 50%", duration: .4, stagger: .01 }, "-=.6");

  // Bunga hidup: seluruh rangkaian berayun dari pangkalnya (lapisan .angin), tiap daun dan bunga
  // ikut bergoyang dengan tempo sendiri (lapisan .ayun), dan bunga "bernapas" sedikit membesar-mengecil.
  const goyangan = new Map();
  const acak = gsap.utils.random;
  function goyang(svg) {
    if (goyangan.has(svg)) return goyangan.get(svg);
    const tw = [];
    $$(".angin", svg).forEach((g, i) => {
      const a = acak(4, 7), arah = i % 2 ? -1 : 1;
      gsap.set(g, { transformOrigin: g.dataset.asal || "50% 100%", rotation: -a * arah });
      tw.push(gsap.to(g, { rotation: a * arah, duration: acak(2.6, 3.6), ease: "sine.inOut", repeat: -1, yoyo: true, delay: acak(0, .8) }));
    });
    $$(".ayun", svg).forEach((g) => {
      const daun = g.classList.contains("daun");
      const a = daun ? acak(7, 13) : acak(5, 9);
      gsap.set(g, { transformOrigin: g.dataset.asal || "50% 100%", rotation: -a });
      tw.push(gsap.to(g, { rotation: a, scale: daun ? 1 : acak(1.05, 1.1), duration: acak(1.6, 2.8), ease: "sine.inOut", repeat: -1, yoyo: true, delay: acak(0, 1.2) }));
    });
    goyangan.set(svg, tw);
    return tw;
  }

  // 2. COVER: lili tergambar, monogram, nama
  let hujanCover = null;
  const animasiCover = () => {
    $$("#cover svg.lili").forEach((s, i) => gambarLili(s, 2.8, i * .4));
    $$("#cover svg.rangkai").forEach((s, i) => mekar(s, .6 + i * .5));
    $$("#cover svg.rangkai, #cover svg.lili").forEach((s) => goyang(s));
    const tl = gsap.timeline({ delay: .3 });
    tl.from("#cover .mono-a1", { y: 40, opacity: 0, duration: 1, ease: "power3.out" })
      .from("#cover .mono-a2", { x: 30, y: 30, opacity: 0, duration: 1, ease: "power3.out" }, "-=.7")
      .from("#cover .mono-ekor", { drawSVG: 0, duration: 1.2, ease: "power2.inOut" }, "-=.5")
      .from(".judul-cover", { clipPath: "inset(-20px -60px 100% -20px)", duration: 1, ease: "power3.inOut", clearProps: "clipPath" }, "-=.8");
    const nama = document.querySelector(".nama-cover");
    if (nama) { const st = SplitText.create(nama, { type: "words,chars", charsClass: "huruf", mask: "chars" }); tl.from(st.chars, { yPercent: 110, duration: .9, ease: "power4.out", stagger: .045 }, "-=.6"); }
    tl.from(".lokasi-cover", { opacity: 0, y: 12, duration: .7 }, "-=.3")
      .from(".tamu", { opacity: 0, y: 20, duration: .7 }, "-=.3")
      .from("#bukaUndangan", { scale: .6, opacity: 0, duration: .8, ease: "elastic.out(1, .6)" }, "-=.3")
      .to("#bukaUndangan", { scale: 1.05, duration: .9, ease: "sine.inOut", repeat: -1, yoyo: true });
    hujanCover = pelanSakura("#hujanCover");
  };
  // Cover baru beranimasi setelah tamu mengetuk layar gerbang (bersamaan dengan lagu pembuka)
  const fontSiap = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  let coverMulai = false;
  window.mulaiCover = () => { if (coverMulai) return; coverMulai = true; fontSiap.then(animasiCover); };
  if (!document.getElementById("gerbang")) window.mulaiCover();
  window.sebelumTutupCover = () => {
    try { if (hujanCover) hujanCover.stop(); } catch (e) {}
    goyangan.forEach((tw, svg) => { if (svg.closest("#cover")) { tw.forEach((t) => t.kill()); goyangan.delete(svg); } });
    gsap.killTweensOf("#bukaUndangan");
  };

  // 3. Semua animasi isi undangan disiapkan diam-diam di balik cover, sedikit demi sedikit
  //    (beberapa tugas per jeda senggang browser). Saat tombol Buka Undangan ditekan, tinggal diputar,
  //    jadi tidak ada lag dan konten tidak "berkedip" disembunyikan lalu dimunculkan.
  const tugas = [];
  const senggang = window.requestIdleCallback ? (fn) => requestIdleCallback(fn, { timeout: 500 }) : (fn) => setTimeout(fn, 50);
  const kerjakanBertahap = () => {
    if (!tugas.length) return;
    senggang((dl) => {
      do { tugas.shift()(); } while (tugas.length && dl && dl.timeRemaining && dl.timeRemaining() > 8);
      kerjakanBertahap();
    });
  };
  const jalankanSisa = () => { while (tugas.length) tugas.shift()(); };

  // Pembuka di bagian sambutan: diputar saat cover terbuka, bukan saat discroll
  let intro = null;
  tugas.push(() => {
    intro = gsap.timeline({ paused: true });
    intro.fromTo(".foto-sambutan", { scale: 1.12 }, { scale: 1, duration: 2.4, ease: "power2.out" }, 0);
    $$(".sambutan svg.rangkai").forEach((s, i) => intro.add(mekar(s), .45 + i * .35));
    const nm = document.querySelector(".sambutan .pisah-scroll");
    if (nm) {
      const st = SplitText.create(nm, { type: "words,chars", charsClass: "huruf", mask: "chars" });
      intro.from(st.chars, { yPercent: 110, duration: .9, ease: "power4.out", stagger: .045 }, .55);
    }
    intro.from(".sambutan .kecil, .tgl-sambutan", { y: 14, opacity: 0, duration: .7, stagger: .12 }, .5)
      .from("#hitung > div", { y: 40, rotateX: -90, opacity: 0, duration: .8, ease: "back.out(1.8)", stagger: .1, transformPerspective: 600 }, .9);
  });

  tugas.push(() => {
    gsap.to("#progres", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: .3 } });
    gsap.to(".foto-sambutan", { yPercent: 12, ease: "none", scrollTrigger: { trigger: ".sambutan", start: "top top", end: "bottom top", scrub: true } });
  });

  // Bunga hidup saat di-scroll:
  // a) bergoyang terus selama terlihat di layar (dijeda saat di luar layar agar ringan)
  // b) rangkaian condong dan bergeser pelan mengikuti posisi scroll
  // c) melengkung sesaat seperti tertiup angin saat scroll cepat
  const rkUtama = [];
  $$("main svg.rangkai, main svg.rk-profil, main svg.rk-kartu, main svg.lili").forEach((svg) => tugas.push(() => {
    const tw = goyang(svg); tw.forEach((t) => t.pause());
    ScrollTrigger.create({ trigger: svg, start: "top bottom", end: "bottom top",
      onToggle: (st) => tw.forEach((t) => (st.isActive ? t.play() : t.pause())) });
    $$(":scope > g.rangkaian", svg).forEach((rk, i) => {
      const r0 = gsap.getProperty(rk, "rotation"), y0 = gsap.getProperty(rk, "y"), arah = i % 2 ? -1 : 1;
      gsap.set(rk, { transformOrigin: rk.dataset.asal || "50% 100%" });
      gsap.fromTo(rk, { rotation: r0 - 10 * arah, y: y0 + 22 }, { rotation: r0 + 10 * arah, y: y0 - 22, ease: "none",
        scrollTrigger: { trigger: svg, start: "top bottom", end: "bottom top", scrub: 1.2 } });
      rkUtama.push(gsap.quickTo(rk, "skewX", { duration: 1, ease: "power3.out" }));
    });
  }));

  // Nama besar di penutup: huruf naik dari balik garis
  $$(".pisah-scroll").filter((el) => !el.closest(".sambutan")).forEach((el) => tugas.push(() => {
    const st = SplitText.create(el, { type: "words,chars", charsClass: "huruf", mask: "chars" });
    gsap.from(st.chars, { yPercent: 110, duration: 1, ease: "power4.out", stagger: .05, scrollTrigger: { trigger: el, start: "top 88%" } });
  }));

  // Lili garis di bagian ayat
  tugas.push(() => $$(".ayat svg.lili").forEach((s) => gsap.timeline({ scrollTrigger: { trigger: ".ayat", start: "top 70%" } }).add(gambarLili(s, 2.4))));

  // Label bagian: garis turun, judul muncul per huruf
  $$(".label").forEach((lb) => tugas.push(() => {
    const h = lb.querySelector("h2"); const st = SplitText.create(h, { type: "words,chars", mask: "chars" });
    lb.removeAttribute("data-anim");
    const tl = gsap.timeline({ scrollTrigger: { trigger: lb, start: "top 88%" } });
    tl.from(lb, { clipPath: "inset(-12px -12px 100% -12px)", duration: .8, ease: "power3.inOut", clearProps: "clipPath" })
      .from(st.chars, { yPercent: 110, duration: .8, ease: "power4.out", stagger: .03 }, "-=.4");
  }));

  // Profil: bingkai terbuka seperti tirai, bunga mekar di pangkal bingkai
  $$(".profil").forEach((p) => tugas.push(() => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: p, start: "top 78%" } });
    tl.from(p.querySelector(".bingkai"), { clipPath: "inset(100% 0% 0% 0% round 999px 999px 18px 18px)", duration: 1.3, ease: "power4.inOut", clearProps: "clipPath" })
      .from(p.querySelector(".bingkai img"), { scale: 1.35, duration: 1.8, ease: "power3.out" }, "<")
      .add(mekar(p.querySelector(".rk-profil")), "-=1")
      .from(p.querySelectorAll("h3, .lengkap, .ortu, a"), { y: 26, opacity: 0, duration: .7, stagger: .1, ease: "power2.out" }, "-=1.2");
  }));
  tugas.push(() => gsap.from(".dan-besar", { scale: 0, rotate: -120, opacity: 0, duration: 1.2, ease: "elastic.out(1, .5)", scrollTrigger: { trigger: ".dan-besar", start: "top 85%" } }));

  // Kartu acara: naik, lalu bunga kecil mekar di pojok
  $$("#daftarAcara .kartu").forEach((k, i) => tugas.push(() => {
    k.removeAttribute("data-anim");
    const tl = gsap.timeline({ scrollTrigger: { trigger: k, start: "top 84%" } });
    tl.from(k, { y: 80, rotate: i % 2 ? 3 : -3, opacity: 0, duration: 1, ease: "power3.out" });
    const rk = k.querySelector(".rk-kartu"); if (rk) tl.add(mekar(rk), "-=.5");
  }));

  // Cerita: garis tumbuh, tiap momen muncul berurutan
  const gw = document.getElementById("daftarCerita");
  if (gw && gw.children.length) {
    tugas.push(() => gsap.fromTo(gw, { "--tinggi": "0%" }, { "--tinggi": "100%", ease: "none", scrollTrigger: { trigger: gw, start: "top 75%", end: "bottom 60%", scrub: true } }));
    $$("#daftarCerita li").forEach((li, i) => tugas.push(() => {
      li.removeAttribute("data-anim");
      const tl = gsap.timeline({ scrollTrigger: { trigger: li, start: "top 84%" } });
      tl.from(li.querySelector(".tanda"), { scale: 0, rotate: -90, duration: .7, ease: "back.out(2)" })
        .from(li.querySelectorAll(".w, h3"), { x: 40, opacity: 0, duration: .7, stagger: .1, ease: "power3.out" }, "-=.4");
      const f = li.querySelector(".foto-cerita");
      if (f) tl.from(f, { y: 50, rotate: i % 2 ? 8 : -8, opacity: 0, duration: 1, ease: "back.out(1.4)" }, "-=.4")
        .from(f.querySelector("img"), { clipPath: "inset(0 0 100% 0)", duration: 1, ease: "power3.inOut", clearProps: "clipPath" }, "<.1");
      tl.from(li.querySelector("p"), { y: 20, opacity: 0, duration: .6 }, "-=.5");
    }));
  }

  // Penutup: lengkung bunga terbentuk satu per satu, monogram tergambar, kelopak turun
  tugas.push(() => {
    const lengkung = document.querySelector(".rk-lengkung");
    if (lengkung) {
      const tl = gsap.timeline({ scrollTrigger: { trigger: ".penutup", start: "top 60%" } });
      $$(".rangkaian", lengkung).forEach((r, i) => tl.add(mekar(r), i * .35));
      tl.from(".penutup .mono-a1, .penutup .mono-a2", { opacity: 0, y: 20, duration: .8, stagger: .2 }, .6)
        .from(".penutup .mono-ekor", { drawSVG: 0, duration: 1 }, 1.2);
    }
    gsap.fromTo(".foto-penutup", { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: ".penutup", start: "top bottom", end: "bottom top", scrub: true } });
    let hujanPenutup = null;
    ScrollTrigger.create({ trigger: ".penutup", start: "top 70%", end: "bottom top",
      onEnter: () => { if (!hujanPenutup) hujanPenutup = pelanSakura("#hujanPenutup"); else hujanPenutup.start(); },
      onEnterBack: () => { if (hujanPenutup) hujanPenutup.start(); },
      onLeave: () => { if (hujanPenutup) hujanPenutup.stop(true); },
      onLeaveBack: () => { if (hujanPenutup) hujanPenutup.stop(true); } });
  });

  // Elemen lain: muncul halus saat discroll
  tugas.push(() => {
    gsap.set("[data-anim]", { y: 36, opacity: 0 });
    ScrollTrigger.batch("[data-anim]", { start: "top 90%", once: true,
      onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: .9, ease: "power3.out", stagger: .12, overwrite: true }) });
  });

  // Persiapan berjalan selama layar gerbang (diam) tampil, jadi animasi cover nanti tetap mulus
  fontSiap.then(() => setTimeout(kerjakanBertahap, 300));

  // Ucapan baru: kartu teratas muncul
  window.ucapanBaru = () => {
    const li = document.querySelector("#daftarUcapan li"); if (!li) return;
    gsap.from(li, { y: -20, scale: .95, opacity: 0, duration: .7, ease: "back.out(1.8)", delay: .3 });
    ScrollTrigger.refresh();
  };

  // Amplop: kartu terbuka satu per satu
  window.amplopTerbuka = (wadah) => {
    gsap.from(wadah.querySelectorAll(".kartu"), { y: 40, rotateX: -60, opacity: 0, transformPerspective: 700, transformOrigin: "50% 0", duration: .8, stagger: .15, ease: "back.out(1.6)" });
    ScrollTrigger.refresh();
  };

  // 4. Tombol Buka Undangan ditekan: sisa persiapan (bila tamu sangat cepat) lalu putar pembuka
  window.bukaMulai = () => {
    jalankanSisa();
    if (intro) intro.play(.15);
  };

  // 5. Cover sudah tergeser habis: aktifkan scroll halus, lalu hitung ulang posisi saat senggang
  window.setelahBuka = () => {
    jalankanSisa();
    try {
      const lenis = window.lenis = new Lenis({ duration: 1.1, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      lenis.on("scroll", (l) => {
        const k = gsap.utils.clamp(-16, 16, -(l.velocity || 0) * .6);
        rkUtama.forEach((q, i) => q(i % 2 ? k * .8 : k));
      });
    } catch (e) {}
    senggang(() => ScrollTrigger.refresh());
  };
})();
