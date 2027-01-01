/* Online oyunda odadaki oyuncuların gördüğü sorular */
import socket from "../socket";
import { gorulenler } from "./gorulenler";

// Sunucu, oyun başlamadan odadaki herkese hangi soruları gördüğünü sorar
socket.on("seen_request", ({ category } = {}, cevap) => {
  if (typeof cevap === "function") cevap(gorulenler(category));
});

// Oda sahibi: odadaki oyuncuların gördüğü sorular → { kod: kaç kişi gördü }
export function odadaGorulenler(kategori) {
  return new Promise((coz) => {
    socket.timeout(3000).emit("collect_seen", { category: kategori }, (hata, sayilar) => {
      if (!hata && sayilar) return coz(sayilar);
      coz(Object.fromEntries(gorulenler(kategori).map((k) => [k, 1])));
    });
  });
}
