// Vorlage. scripts/service-worker-plugin.ts setzt beim Bauen Version und Dateiliste (Pfad → SHA-256) ein.
const VERSION = 'e509a089a3b6';
const DATEIEN = {"./app.webmanifest":"ef81dc067136f4f06633c56872aab59275553f7b686d14eaaebd89a837ad7dbc","./assets/Speicherfehler-CObKXIg9.css":"fcdd18ebd4a7b097786916b4921c1c59a95e951cc18740d60e6d0f87b22b2898","./assets/Speicherfehler-CbBXWFHc.js":"8f310ccc8b42863e0018a6f87350d0bc0af0757f63e8a4377e85bcaa44baef55","./assets/barcode-BwoGA13I.js":"58731fc60c20dad0aa6bb988f037d669c9d897b6ffc3a9eb0a6e18ab8802a83d","./assets/bild-CpipPrcy.js":"dcd0bd1d50c8e32ac104658ef5334c883b1bbc21e6160848c0b7d65fc4c5973f","./assets/erinnerung-Bvn8JJ2e.js":"9b88b4d7125d5a693148562bbc6a87b9112f297882f54ac1d8d82c4e863efdb1","./assets/essen-BB_uMkhG.css":"ed43521552ec991ded80f4497485d949ceeeb4585ca952e83a332e1d24b5ed39","./assets/essen-BtZrN8m_.js":"ce0145e68e1f15865134dd77c39284b0ae47c2d690f1de9f1284ce5fc3cd8664","./assets/fit-parser-B0vR02pT.js":"22f79b6c7993159920f23c4d1acf464a964e5584644ea5ca5641f8f671430264","./assets/freunde-C1DwcZWA.js":"eee0c464c31bbe292d8eff3fb211a9929b15c1db95896c0636336d247d923296","./assets/freunde-C5qyscJh.css":"70dcb1000be8c158f7970fa896fda299b7841bcf5910fe50998dcf31348d8805","./assets/index-BUEMj8-S.css":"aa63f018814208627112d0f9b4912310d4aa6c06a1bc5fd8b4cdca9b8a0a7036","./assets/index-DMTXiOFt.js":"cd26f4c4ae16d8a2918929d4e745a9711b12a2a03bbf5af27a3b8abacbf7aa70","./assets/mehr-yKnZeAB1.js":"d138014c7a9ff1ce384167e2398214477db85306d12b19b4bec1d30e4036be63","./assets/plan-D9T7wx1I.js":"0114852e1679b75511f2582fc0dda3d5dd78a13438600454899f03bdb3593271","./assets/plan-DV-C9UP9.css":"84ccd5e92b6917740a116c9efc241f475ec055f2e2f74e99680babb04937a1c4","./assets/reader-3AoHesbB.js":"b4b96fcbf488f444cba698be3eddc6dee0be5180e839998a379fbe7e5705b88a","./assets/reihenfolge-0zQ39c_x.css":"d3a6d9022fbb6e9a9668784f38fe62fe0bf323589dd36b0f50ed9b4096326dc9","./assets/reihenfolge-g8HVIwVs.js":"521ff9c8e36266f776a2ae989fd769fa990e333a93b59ab715344d0ce15aa24a","./assets/rolldown-runtime-BLXQ4ufn.js":"a48dc314a578fa826f7bf2a99d74dd7a1459021e1a723eaf44bf290ec0e676d6","./assets/start-d1kFpPBG.js":"d42f86eed2ce7125194f91e2c103119b8c686756df1a8966cf7dd621698998e2","./assets/suche-DuxBkPt5.js":"9db7b7f36a0686cfb1dbcf3961d14efe38eb0e1ff16bc4eb9ce5d754f86b6bc2","./assets/training-DWtdIxUv.js":"743aa3319cda6120848766e157189bf1a30c786e3ce715567f32dbbe0729c411","./assets/uhr-BoT7sJla.js":"8d415363208573b99b1864fe08026a69f59e95d20c1237f628875aafc6f15282","./assets/uhr-C7nkrc0v.css":"9bfbdf841cc9565aa7b72765517f7d0c1c25f89fc284225e2a75c8958dbc79ec","./assets/useHeute-Ddfxnotp.js":"4be9b7d8218207c5b9b291afe1969896807dd53e492f313438c393dc651728c4","./assets/verlauf-B_rEE08a.css":"a3d93808d3e202f5000b14c07bf3883d912cdb3146eddcf663cd5d8b381b061f","./assets/verlauf-D1J77Ofs.js":"ad793aad1f4844e624738c31522ccbc269096f90f749f118c2f69e533dd0aa1d","./assets/zxing_reader-xXr49bmf.wasm":"98354cd653ca45dd875673c34ab4b0e995672f3eda758d6ab79a1ed8b77811f1","./index.html":"53af6a271abe518eb6211a53d4896ccd6d4853555a159a339a3281dc19a0680b","./lizenzen.txt":"c249de11056f3b88388c0a0ca46770997ec20113c1628a0d21da19fa9048767b","./symbole/apple-touch-icon.png":"99e77548997f39a372e0734e8e36abf0ceefa03019eebd1676400f5e31062199","./symbole/favicon.png":"d0468f61b729b39b89b1fa2500a114c7c43e01e5c982118ac412640ca518c3a5","./symbole/symbol-192.png":"45bd1bac4a7bbcd372ba0ac1a85d6c1d1bf93967e5617efc9b4e849af70e66dd","./symbole/symbol-512.png":"6621211ce0abf5dc67bfb4c6ceac5d0010eb1bb304b4b4d32f4b7ca48d30d1f7","./symbole/symbol-maskierbar-512.png":"d0a33562c88df02e11a120624f89974e12c051bbaa8c3657a09cdf602f9d81f7"};
// Der Name enthält den Unterpfad: Andere Seiten auf derselben Adresse haben eigene Speicher, die wir nie anfassen.
const VORSATZ = `satzwerk:${new URL(self.registration.scope).pathname}:`;
const SPEICHER = VORSATZ + VERSION;
const volleAdresse = (pfad) => new URL(pfad, self.registration.scope).href;
const START = volleAdresse('./index.html');
/** Merkzettel im Speicher jeder Version, die einmal gelaufen ist. */
const AKTIV_SEIT = volleAdresse('./.aktiv-seit');
const BEKANNT = new Set(Object.keys(DATEIEN).map(volleAdresse));

async function pruefsumme(inhalt) {
  return [...new Uint8Array(await crypto.subtle.digest('SHA-256', inhalt))].map((b) => b.toString(16).padStart(2, '0')).join('');
}
const passt = async (antwort, summe) => !!antwort && (await pruefsumme(await antwort.clone().arrayBuffer())) === summe;
async function holeGeprueft(pfad, summe) {
  // Unveränderte Dateien der Vorversion sparen Datenvolumen.
  const alt = pfad.startsWith('./assets/') && (await caches.match(volleAdresse(pfad)));
  if (await passt(alt || undefined, summe)) return alt;
  // Die Version in der Adresse umgeht Zwischenspeicher auf dem Weg.
  const r = await fetch(`${volleAdresse(pfad)}?v=${summe.slice(0, 12)}`, { cache: 'no-store', credentials: 'omit' });
  if (!r.ok) throw new Error(`${pfad}: ${r.status}`);
  const inhalt = await r.arrayBuffer();
  // Passt eine Datei nicht zur Liste, wird gerade erst veröffentlicht. Dann bleibt alles beim Alten, später neuer Versuch.
  if ((await pruefsumme(inhalt)) !== summe) throw new Error(`${pfad}: andere Fassung`);
  return new Response(inhalt, { headers: { 'Content-Type': r.headers.get('Content-Type') ?? 'application/octet-stream' } });
}

self.addEventListener('install', (e) => {
  e.waitUntil(
    (async () => {
      // Kommt eine frühere Version zurück, gibt es ihren Speicher schon, und vielleicht läuft sie gerade noch damit.
      const gabEs = await caches.has(SPEICHER);
      const speicher = await caches.open(SPEICHER);
      try {
        const offen = Object.entries(DATEIEN);
        await Promise.all(
          Array.from({ length: 6 }, async () => {
            for (let n = offen.pop(); n; n = offen.pop()) {
              const [pfad, summe] = n;
              if (gabEs && (await passt(await speicher.match(volleAdresse(pfad)), summe))) continue;
              await speicher.put(volleAdresse(pfad), await holeGeprueft(pfad, summe));
            }
          }),
        );
      } catch (fehler) {
        if (!gabEs) await caches.delete(SPEICHER);
        throw fehler;
      }
    })(),
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    (async () => {
      const eigene = (await caches.keys()).filter((k) => k.startsWith(VORSATZ) && k !== SPEICHER);
      // Die zuletzt aktive Version bleibt, damit ein noch offenes Fenster seine alten Teile findet. Dazwischen nur geladene nicht.
      const seit = async (k) => Number(await (await (await caches.open(k)).match(AKTIV_SEIT))?.text()) || 0;
      const nachZeit = await Promise.all(eigene.map(async (k) => [k, await seit(k)]));
      nachZeit.sort((a, b) => b[1] - a[1]);
      await Promise.all(nachZeit.slice(1).map(([k]) => caches.delete(k)));
      await (await caches.open(SPEICHER)).put(AKTIV_SEIT, new Response(String(Date.now())));
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('message', (e) => {
  if (e.data === 'uebernehmen') self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  const { request } = e;
  const url = new URL(request.url);
  // Fremde Adressen (Uhr, Rangliste, Lebensmittel) laufen immer unverändert am Service Worker vorbei.
  if (request.method !== 'GET' || url.origin !== location.origin || !url.href.startsWith(self.registration.scope)) return;
  url.hash = '';
  url.search = '';
  if (request.mode === 'navigate') {
    if (url.href !== self.registration.scope && url.href !== START) return;
    e.respondWith(caches.open(SPEICHER).then((s) => s.match(START)).then((r) => r ?? fetch(request)));
    return;
  }
  if (BEKANNT.has(url.href)) {
    e.respondWith(caches.open(SPEICHER).then((s) => s.match(url.href)).then((r) => r ?? fetch(request)));
  } else if (url.pathname.includes('/assets/')) {
    // Teile einer älteren, noch offenen Version.
    e.respondWith(
      (async () => {
        for (const k of await caches.keys()) {
          const r = k.startsWith(VORSATZ) && (await (await caches.open(k)).match(url.href));
          if (r) return r;
        }
        return fetch(request);
      })(),
    );
  }
});
