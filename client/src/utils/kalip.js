/*
  Soru kalıbı: "… hangi ülkedendir?", "… hangi yıl kuruldu?" gibi yalnızca adı
  değişen sorular aynı kalıptadır. Bir oyunda aynı kalıp sık çıkmasın diye kullanılır.
  "kimdir, nedir, hangisidir" gibi genel bitişlerde son iki sözcük de aynıysa kalıp sayılır
  ("adlı eserin yazarı kimdir").
*/
const GENEL = /^(kimdir|kimdi|kim|nedir|neydi|ne|hangisidir|hangisiydi|hangisi|hangi(si)? (doğrudur|yanlıştır|değildir)|ne (ad|isim) (verilir|verilirdi)|ne denir|ne anlama gelir|ne demektir)$/;

export function kalip(q) {
  const s = (q.question || "").toLocaleLowerCase("tr").replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim();
  if (/ (doğdu|doğmuştur|dünyaya geldi|dünyaya gelmiştir)$/.test(s)) return "doğum";
  const m = s.match(/.*(?:^|\s)((?:hangi|kaç|kim|ne|nere)\S*(?:\s.*)?)$/);
  if (!m) return null;
  const son = m[1];
  if (/başkenti (hangisidir|neresidir)$/.test(s)) return "başkent";
  // Genel bitişte ve "… kaçtır" sorularında kalıbı önceki iki sözcük belirler
  if (GENEL.test(son) || son === "kaçtır") {
    const once = s.slice(0, s.length - son.length).trim().split(" ").slice(-2).join(" ");
    return once.includes(" ") ? once + " " + son : null;
  }
  if (/^(hangi|kaç) (yıl|sene|tarih)/.test(son) || /^ne zaman/.test(son)) return "yıl";
  if (/^hangi ülke/.test(son)) return "ülke";
  return son.split(" ").slice(0, 4).join(" ");
}

// Karışık sıralamada aynı kalıptan iki soruyu elden geldiğince yan yana getirmez
export function aralikli(sorular) {
  const kalan = sorular.map((q) => ({ q, k: kalip(q) }));
  const sonuc = [];
  let onceki = null;
  while (kalan.length) {
    const say = {};
    for (const x of kalan) if (x.k) say[x.k] = (say[x.k] || 0) + 1;
    // Kalanın yarısını tutan kalıp varsa önce o gelir, yoksa sona yığılır
    const cok = Object.keys(say).find((k) => k !== onceki && say[k] * 2 > kalan.length);
    let i = cok ? kalan.findIndex((x) => x.k === cok) : kalan.findIndex((x) => !x.k || x.k !== onceki);
    if (i < 0) i = 0;
    const [x] = kalan.splice(i, 1);
    sonuc.push(x.q);
    onceki = x.k;
  }
  return sonuc;
}
