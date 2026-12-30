// Vorlage. scripts/service-worker-plugin.ts setzt beim Bauen Version und Dateiliste (Pfad → SHA-256) ein.
const VERSION = '07252c8dced8';
const DATEIEN = {"./app.webmanifest":"ef81dc067136f4f06633c56872aab59275553f7b686d14eaaebd89a837ad7dbc","./assets/Speicherfehler-BurWoACQ.js":"4d30091dd3704f1c05540e8b174bb04d042368d3c24d21264c5a3f62d48bf441","./assets/Speicherfehler-CObKXIg9.css":"fcdd18ebd4a7b097786916b4921c1c59a95e951cc18740d60e6d0f87b22b2898","./assets/barcode-BlAuV4j0.js":"f0051abedd5ac3247d8308416487567c70831d4e39b8ee1a69657e8558efa8a4","./assets/bild-CptX0Ucx.js":"6aaccfd80c461edd25f2bbb3024786e8dd92c2e264c82fd7f46e1357dd60ec5b","./assets/erinnerung-Do28xKOq.js":"a0ac393f50df99bd47d81eb56e046469c608a2dc726e0968f40285e048977869","./assets/essen-BA61rPyp.js":"e4bfca1a0f9cd6e42bfa0e8709397c0c73a16cbf52a365ac8278445e0888b885","./assets/essen-BB_uMkhG.css":"ed43521552ec991ded80f4497485d949ceeeb4585ca952e83a332e1d24b5ed39","./assets/fit-parser-B0vR02pT.js":"22f79b6c7993159920f23c4d1acf464a964e5584644ea5ca5641f8f671430264","./assets/freunde-BJItl6sm.js":"b6ba4d4c1a41513592b3b5e8b8568dc66aa4d8bc4fcb3b46831f73d06d228ccc","./assets/freunde-C5qyscJh.css":"70dcb1000be8c158f7970fa896fda299b7841bcf5910fe50998dcf31348d8805","./assets/index-BUEMj8-S.css":"aa63f018814208627112d0f9b4912310d4aa6c06a1bc5fd8b4cdca9b8a0a7036","./assets/index-BbMvXu3G.js":"d4f5c7de7211be8d3a0d55cbaf17de4b382894c4f9cd0a0c32d0fe4e32b36e66","./assets/mehr-DxwHAh2z.js":"b12c69ba4e4613c69601ec11a267520936951992ac04db6f2060e5dde496628b","./assets/plan-COG-m7si.js":"2eaf246ccbb902d91441040b971257b43211917f24a32dc846dc044a799c166c","./assets/plan-DV-C9UP9.css":"84ccd5e92b6917740a116c9efc241f475ec055f2e2f74e99680babb04937a1c4","./assets/reader-3AoHesbB.js":"b4b96fcbf488f444cba698be3eddc6dee0be5180e839998a379fbe7e5705b88a","./assets/reihenfolge-0zQ39c_x.css":"d3a6d9022fbb6e9a9668784f38fe62fe0bf323589dd36b0f50ed9b4096326dc9","./assets/reihenfolge-CX_5Ah7E.js":"935a6222960820190bb83985e0e586328afd5b42ec2df42556c6bf70514698eb","./assets/rolldown-runtime-BLXQ4ufn.js":"a48dc314a578fa826f7bf2a99d74dd7a1459021e1a723eaf44bf290ec0e676d6","./assets/start-BejCHtkX.js":"6449c033c30bef1455e51690bc5e6d13d22b78ac7355b9f588f772aa1455b51f","./assets/suche-B2IUX8kW.js":"65dd51a73c07beda6e43253bbcf2daaef85edd9351cade90b9cfac7f6ef60b6e","./assets/training-CUW1RFqI.js":"924d191ef4515cb19420f86a6e20e43985e38d10b6b693c7fa38d26dd232ae7f","./assets/uhr-B7hTXmw4.js":"2667dcad46070818f11637dc4d663292702e44942df8d279597017e9222463b0","./assets/uhr-C7nkrc0v.css":"9bfbdf841cc9565aa7b72765517f7d0c1c25f89fc284225e2a75c8958dbc79ec","./assets/useHeute-BvzSXa1I.js":"8dff026fe644cfb1e363c7f81b0268dddcce9d8595f8e7f754f1f3293db9aad7","./assets/verlauf-B_rEE08a.css":"a3d93808d3e202f5000b14c07bf3883d912cdb3146eddcf663cd5d8b381b061f","./assets/verlauf-DTwC9sAB.js":"5c9013d422d8c9cd465671b34824d4ebcdf33b601b3f11b948a1da14c6e41c49","./assets/zxing_reader-xXr49bmf.wasm":"98354cd653ca45dd875673c34ab4b0e995672f3eda758d6ab79a1ed8b77811f1","./index.html":"574a25fadd2102d8e92299fe7b3271dad9adb9290a5169038a106c8bb358728c","./lizenzen.txt":"c249de11056f3b88388c0a0ca46770997ec20113c1628a0d21da19fa9048767b","./symbole/apple-touch-icon.png":"99e77548997f39a372e0734e8e36abf0ceefa03019eebd1676400f5e31062199","./symbole/favicon.png":"d0468f61b729b39b89b1fa2500a114c7c43e01e5c982118ac412640ca518c3a5","./symbole/symbol-192.png":"45bd1bac4a7bbcd372ba0ac1a85d6c1d1bf93967e5617efc9b4e849af70e66dd","./symbole/symbol-512.png":"6621211ce0abf5dc67bfb4c6ceac5d0010eb1bb304b4b4d32f4b7ca48d30d1f7","./symbole/symbol-maskierbar-512.png":"d0a33562c88df02e11a120624f89974e12c051bbaa8c3657a09cdf602f9d81f7"};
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
