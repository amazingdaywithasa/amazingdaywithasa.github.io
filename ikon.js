/*
  Ikon garis untuk tiap bagian undangan (digambar sendiri, 24x24).
  Garis utama memakai warna zaitun, kelas .aksen memakai oranye.
  Logo bank berupa versi sederhana (wordmark) dengan warna merek.
*/
window.IKON = (() => {
  const hatiKecil = (x, y, s = 1) => `<path class="aksen" d="M${x} ${y + 3.6 * s}s${-3 * s} ${-1.8 * s} ${-3 * s} ${-3.6 * s}a${1.5 * s} ${1.5 * s} 0 0 1 ${3 * s} ${-.6 * s} ${1.5 * s} ${1.5 * s} 0 0 1 ${3 * s} ${.6 * s}c0 ${1.8 * s} ${-3 * s} ${3.6 * s} ${-3 * s} ${3.6 * s}z"/>`;
  const P = {
    quran: '<path d="M3 6.5c3-1.6 6-1.6 9 .4 3-2 6-2 9-.4v12.6c-3-1.6-6-1.6-9 .4-3-2-6-2-9-.4z"/><path d="M12 6.9v12.6"/><path class="aksen" d="M17.4 9.3a2.3 2.3 0 1 0 0 4.2 2.8 2.8 0 0 1 0-4.2z"/>',
    cincin: '<circle cx="9" cy="14.5" r="5.5"/><circle cx="15" cy="14.5" r="5.5"/><path class="aksen" d="M7.2 6.3 8.7 3.8h2.6l1.5 2.5L10 9.2z"/>',
    kalender: '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/>' + hatiKecil(12, 12.6),
    hati: '<path d="M12 20s-7.5-4.6-7.5-10A4 4 0 0 1 12 7.6 4 4 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/><path class="aksen" d="M18.5 2.8v3.4M16.8 4.5h3.4M4.2 4v2M3.2 5h2"/>',
    kamera: '<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M8.5 7 10 4.5h4L15.5 7"/><circle cx="12" cy="13.5" r="3.6"/><circle class="aksen" cx="17.6" cy="10" r=".7"/>',
    amplop: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3.5 6.5 12 13l8.5-6.5"/>' + hatiKecil(12, 13.2, .8),
    kado: '<rect x="4" y="10.5" width="16" height="9.5" rx="1.5"/><rect x="3" y="7" width="18" height="3.5" rx="1"/><path d="M12 7v13"/><path class="aksen" d="M12 7c-1.4-3-5-3.6-5-1.6S10 7 12 7zm0 0c1.4-3 5-3.6 5-1.6S14 7 12 7z"/>',
    surat: '<path d="M14 4H6.5A2.5 2.5 0 0 0 4 6.5v11A2.5 2.5 0 0 0 6.5 20h11a2.5 2.5 0 0 0 2.5-2.5V11"/><path d="M8 9h4M8 13h5M8 16.5h3"/><path class="aksen" d="m15.3 12.8 5.2-5.2a1.5 1.5 0 0 0-2.1-2.1l-5.2 5.2-.6 2.7z"/>',
    pesan: '<path d="M4 5h16a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 20 17h-9.5L6 20.5V17H4a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 4 5z"/>' + hatiKecil(12, 8.6),
    akad: '<circle cx="9" cy="14.5" r="5.5"/><circle cx="15" cy="14.5" r="5.5"/><path class="aksen" d="M7.2 6.3 8.7 3.8h2.6l1.5 2.5L10 9.2z"/>',
    resepsi: '<circle cx="12" cy="12.5" r="5.6"/><circle class="aksen" cx="12" cy="12.5" r="2.8"/><path d="M3 4v5.2A1.6 1.6 0 0 0 4.6 10.8M4.6 10.8V20M6.2 4v5.2a1.6 1.6 0 0 1-1.6 1.6M20.6 4c-1.4 1-2 3-2 5.6h2V20"/>',
    lokasi: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle class="aksen" cx="12" cy="10" r="2.3"/>',
    kampus: '<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10.5V18M9.5 10.5V18M14.5 10.5V18M19 10.5V18M3 20h18"/><circle class="aksen" cx="12" cy="7.4" r="1"/>',
    buku: '<path d="M4 5.5h5.5A2.5 2.5 0 0 1 12 8v12a2 2 0 0 0-2-2H4zM20 5.5h-5.5A2.5 2.5 0 0 0 12 8v12a2 2 0 0 1 2-2h6z"/><path class="aksen" d="M6.5 9.5h3M14.5 9.5h3M6.5 12.5h3"/>',
    toga: '<path d="M2.5 9 12 4.5 21.5 9 12 13.5z"/><path d="M6.5 11.2v4.3c0 1.5 2.5 3 5.5 3s5.5-1.5 5.5-3v-4.3"/><path class="aksen" d="M21.5 9v5.5"/>',
    video: '<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><circle class="aksen" cx="12" cy="10" r="2.4"/><path d="M8.6 16c.8-1.6 2-2.3 3.4-2.3s2.6.7 3.4 2.3M10.5 19h3"/>'
  };
  const svg = (nama) => P[nama] ? `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${P[nama]}</svg>` : "";
  const BANK = {
    mandiri: '<svg class="logo-bank" viewBox="0 0 150 44" role="img" aria-label="Bank Mandiri"><text x="2" y="30" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="31" letter-spacing="-1" fill="#003D79">mandiri</text><path d="M110 12c9-9 25-11 37-4-10-3-22-1-31 6z" fill="#FFB700"/><path d="M112 17c8-6 20-7 30-2-9-1-18 1-26 5z" fill="#FFB700" opacity=".7"/></svg>',
    bri: '<svg class="logo-bank" viewBox="0 0 142 44" role="img" aria-label="Bank BRI"><rect x="1" y="2" width="58" height="40" rx="7" fill="#00529C"/><text x="30" y="31" text-anchor="middle" font-family="Arial Black, Arial, Helvetica, sans-serif" font-weight="900" font-size="22" fill="#fff">BRI</text><text x="66" y="28" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="15" fill="#00529C">Bank BRI</text></svg>'
  };
  return { svg, bank: (k) => BANK[k] || "" };
})();
