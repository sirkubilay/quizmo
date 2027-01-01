/*
  Görülen sorular: oyuncu aynı soruyla yeniden karşılaşmasın diye
  kategori başına, ekrana gelen soruların kısa kodları cihazda saklanır.
  Liste eskiden yeniye sıralıdır; bütün sorular görülünce en eskiler geri döner.
*/
const anahtar = (kategori) => `quizmo_seen_${kategori}`;
const EN_COK = 4000;

// Sorunun metni ve şıklarından kısa kod: soru numarası değişse de kod aynı kalır
export function soruKodu(q) {
  const s = [q.question, ...[...(q.options || [])].sort()].join("|");
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x01000193);
  return (h >>> 0).toString(36);
}

export function gorulenler(kategori) {
  try {
    const l = JSON.parse(localStorage.getItem(anahtar(kategori)) || "[]");
    return Array.isArray(l) ? l : [];
  } catch { return []; }
}

export function goruldu(kategori, q) {
  if (!kategori || !q) return;
  const kod = soruKodu(q);
  const l = gorulenler(kategori).filter((k) => k !== kod);
  l.push(kod);
  try { localStorage.setItem(anahtar(kategori), JSON.stringify(l.slice(-EN_COK))); } catch { /* depolama dolu ya da kapalı */ }
}
