import { kalip, aralikli } from "../../utils/kalip.js";
import { gorulenler, soruKodu } from "../../utils/gorulenler.js";
import diziFiimler from "./dizi-filmler.js";
import genelKultur from "./genel-kultur.js";
import cografya from "./cografya.js";
import spor from "./spor.js";
import bilim from "./bilim.js";
import psikoloji1 from "./psikoloji-1.js";
import hukukSiyaset1 from "./hukuk-siyaset-1.js";
import mimariYapilar1 from "./mimari-yapilar-1.js";
import ekonomiFinans1 from "./ekonomi-finans-1.js";
import modaVeTasarim1 from "./moda-tasarim-1.js";
import oyunlarVeHobi1 from "./oyunlar-hobi-1.js";
import osmanliTarihi1 from "./osmanli-tarihi-1.js";
import cumhuriyetTarihi1 from "./cumhuriyet-tarihi-1.js";
import dunyaTarihi1 from "./dunya-tarihi-1.js";
import turkMutfagi1 from "./turk-mutfagi-1.js";
import muzeler1 from "./muzeler-1.js";
import turkceDilBilgisi1 from "./turkce-dil-bilgisi-1.js";
import dortIslem1 from "./dort-islem-1.js";
import islamiyet1 from "./islamiyet-1.js";
import islamTarihi1 from "./islam-tarihi-1.js";
import baskentler1 from "./baskentler-1.js";
import dunyaMutfagi1 from "./dunya-mutfagi-1.js";
import turkEdebiyati1 from "./turk-edebiyati-1.js";
import hayvanlarAlemi1 from "./hayvanlar-alemi-1.js";
import okyanuslarVeDenizler1 from "./okyanuslar-denizler-1.js";
import bitkilerVeBotanik1 from "./bitkiler-botanik-1.js";
import dunyaEdebiyati1 from "./dunya-edebiyati-1.js";
import ingilizce1 from "./ingilizce-1.js";
import muzikDunyasi1 from "./muzik-dunyasi-1.js";
import tipVeSaglik1 from "./tip-saglik-1.js";
import mitoloji1 from "./mitoloji-1.js";
import kimya1 from "./kimya-1.js";
import dinVeInanc1 from "./din-inanc-1.js";
import uzayVeAstronomi1 from "./uzay-astronomi-1.js";
import matematik1 from "./matematik-1.js";
import felsefe1 from "./felsefe-1.js";
import cizgiFilmler1 from "./cizgi-filmler-1.js";
import fizik1 from "./fizik-1.js";
import teknolojiBilgisayar1 from "./teknoloji-bilgisayar-1.js";
import futbol1 from "./futbol-1.js";
import biyoloji1 from "./biyoloji-1.js";
import basketbol1 from "./basketbol-1.js";
import tarih1 from "./tarih-1.js";

const questionBank = {
  "tarih": [
    ...tarih1,
  ],
  "dizi-filmler": diziFiimler,
  "genel-kultur": genelKultur,
  "cografya": cografya,
  "spor": spor,
  "bilim": bilim,
  "psikoloji": [
    ...psikoloji1,
  ],
  "hukuk-siyaset": [
    ...hukukSiyaset1,
  ],
  "mimari-yapilar": [
    ...mimariYapilar1,
  ],
  "ekonomi-finans": [
    ...ekonomiFinans1,
  ],
  "moda-tasarim": [
    ...modaVeTasarim1,
  ],
  "oyunlar-hobi": [
    ...oyunlarVeHobi1,
  ],
  "osmanli-tarihi": [
    ...osmanliTarihi1,
  ],
  "cumhuriyet-tarihi": [
    ...cumhuriyetTarihi1,
  ],
  "dunya-tarihi": [
    ...dunyaTarihi1,
  ],
  "turkce-dil-bilgisi": [
    ...turkceDilBilgisi1,
  ],
  "dort-islem": [
    ...dortIslem1,
  ],
  "islamiyet": [
    ...islamiyet1,
  ],
  "islam-tarihi": [
    ...islamTarihi1,
  ],
  "baskentler": [
    ...baskentler1,
  ],
  "muzeler": [
    ...muzeler1,
  ],
  "turk-mutfagi": [
    ...turkMutfagi1,
  ],
  "dunya-mutfagi": [
    ...dunyaMutfagi1,
  ],
  "turk-edebiyati": [
    ...turkEdebiyati1,
  ],
  "hayvanlar-alemi": [
    ...hayvanlarAlemi1,
  ],
  "okyanuslar-denizler": [
    ...okyanuslarVeDenizler1,
  ],
  "bitkiler-botanik": [
    ...bitkilerVeBotanik1,
  ],
  "dunya-edebiyati": [
    ...dunyaEdebiyati1,
  ],
  "ingilizce": [
    ...ingilizce1,
  ],
  "muzik-dunyasi": [
    ...muzikDunyasi1,
  ],
  "tip-saglik": [
    ...tipVeSaglik1,
  ],
  "mitoloji": [
    ...mitoloji1,
  ],
  "kimya": [
    ...kimya1,
  ],
  "din-inanc": [
    ...dinVeInanc1,
  ],
  "uzay-astronomi": [
    ...uzayVeAstronomi1,
  ],
  "matematik": [
    ...matematik1,
  ],
  "felsefe": [
    ...felsefe1,
  ],
  "cizgi-filmler": [
    ...cizgiFilmler1,
  ],
  "fizik": [
    ...fizik1,
  ],
  "teknoloji-bilgisayar": [
    ...teknolojiBilgisayar1,
  ],
  "futbol": [
    ...futbol1,
  ],
  "biyoloji": [
    ...biyoloji1,
  ],
  "basketbol": [
    ...basketbol1,
  ],
};

/* ── Düzgün karıştırma (Fisher-Yates) ── */
function fisherYates(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/*
  Oyunun sorularını seçer:
  - zorluk belirtilmediyse kolay / orta / zor'dan eşit pay alınır,
  - aynı kalıptan ("… hangi ülkedendir?" gibi) her 5 soruda en çok 1 soru çıkar,
  - havuz yetmezse önce zorluk payı, sonra kalıp sınırı gevşetilir.
*/
function secim(pool, count, difficulty) {
  const enCok = Math.max(1, Math.ceil(count / 5));
  const havuz = fisherYates(pool);
  const picked = [], alinan = new Set(), say = {};
  const al = (uygun, hedef, sinirli = true) => {
    for (const q of havuz) {
      if (picked.length >= hedef) return;
      if (alinan.has(q) || !uygun(q)) continue;
      const k = kalip(q);
      if (sinirli && k && (say[k] || 0) >= enCok) continue;
      if (k) say[k] = (say[k] || 0) + 1;
      alinan.add(q);
      picked.push(q);
    }
  };
  if (!difficulty) {
    const base = Math.floor(count / 3), rem = count % 3;
    const pay = [["hard", base], ["medium", base + (rem > 1 ? 1 : 0)], ["easy", base + (rem > 0 ? 1 : 0)]];
    for (const [d, n] of pay) al((q) => q.difficulty === d, picked.length + n);
    al((q) => q.difficulty === "medium", count);
  }
  al(() => true, count);
  al(() => true, count, false);
  return aralikli(fisherYates(picked));
}

/*
  Görülmemiş sorular önce gelir. Yetmezse eksik kısım en az kişinin gördüğü,
  onların içinde de en eski görülen sorularla tamamlanır.
  odadaki: online oyunda { soru kodu: kaç oyuncu gördü }
*/
function gorulmeyenler(categoryId, pool, count, odadaki) {
  const sira = new Map(gorulenler(categoryId).map((k, i) => [k, i]));
  const yeni = [], eski = [];
  for (const q of pool) {
    const kod = soruKodu(q);
    const kisi = odadaki ? (odadaki[kod] || 0) : (sira.has(kod) ? 1 : 0);
    if (kisi) eski.push({ q, kisi, sira: sira.get(kod) ?? -1 });
    else yeni.push(q);
  }
  if (yeni.length >= count) return yeni;
  eski.sort((a, b) => a.kisi - b.kisi || a.sira - b.sira);
  return [...yeni, ...eski.slice(0, count - yeni.length).map((e) => e.q)];
}

export function getQuestions(categoryId, difficulty = null, count = 10, odadaki = null) {
  const all = gorulmeyenler(
    categoryId,
    (questionBank[categoryId] || []).filter(q => !difficulty || q.difficulty === difficulty),
    count, odadaki,
  );
  return secim(all, count, difficulty);
}

export function hasQuestions(categoryId) {
  return !!questionBank[categoryId]?.length;
}

export function getQuestionCount(categoryId) {
  return questionBank[categoryId]?.length || 0;
}

export default questionBank;
