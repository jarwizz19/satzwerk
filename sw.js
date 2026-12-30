// Vorlage. scripts/service-worker-plugin.ts setzt beim Bauen Version und Dateiliste (Pfad → SHA-256) ein.
const VERSION = '5ceada512dbe';
const DATEIEN = {"./app.webmanifest":"d2e9436ad2ce3b758335588dbe281c16aa30f02a12006a0a2604f425324f2495","./assets/Speicherfehler-BXRYJ0ly.js":"e6e8c2460508dd19eb67079bb1b04dd9513ffc3c7197a6527d5bfc5f4f0a54fb","./assets/Speicherfehler-DvnI_wvm.css":"fa7bc657e009a11bff55f9aa571e1b963dcb29cb234695aba0865cbe63052fae","./assets/Teile-Dsef9uSr.js":"19df41858263acd731d649e95da64b6ce11f3b901452aaf3f9dbe43f939cebbc","./assets/barcode-BQ2ne_mB.js":"017cd6a37207a0d1319bb11a3f957948114cc63ebf3e96383100b18c38585067","./assets/beton-DVJXPqtp.webp":"9fb7da5018fefc840561bee7be02a703a45675c594ad0f0c9400d9ca0c7cd91b","./assets/beton-klein-Dd1EnLHl.webp":"a507d230462afc4fe2adf68165081432356528f4f53cde73076f4d04d7fb377c","./assets/beton-weich-DHyUCCJw.webp":"1097d2f4bc046f8d2679858eb7a07dc5e20e60557c48accce74cc5072f67ef6c","./assets/brandung-DtcwkUbY.webp":"99a3e2ba53a182bf1353d8285e55f6246f71025a7e07c9fac54a320873696ee9","./assets/brandung-klein-DzPDsZyt.webp":"b2c04a51a47055da801728d701192384fef6dcb7186ffd3f90d07dc3d58463f2","./assets/brandung-weich-lXr11bik.webp":"caca19f8259f043087fbe33b8e37036288ff78b1446a2622f334b7a25a6fe543","./assets/duene-Ctd5fQ_r.webp":"b93881ccd7eac3144de8646f7dcf6a94287ebcfed3598cda13dc32bec13566b8","./assets/duene-klein-BLOli-g0.webp":"df9caf8211e06099297b54d696d789bed55aa8dd223be995611a5b048e3b953f","./assets/duene-weich-p7TGiNWz.webp":"cc23ebf70b3a970d2e876fcf5f1c8cb09397892674906143bb2cec2a2e4a4630","./assets/energie-mJ4_s18j.js":"5ea2300e872dabf2fc9263957158015e6796ed9aaad23c998388ef6644455824","./assets/erinnerung-DZN1MpgY.js":"09541a65cc89067e2517380592aad47f1e851be4468321554702751a8735d17d","./assets/essen-Dry06kl7.css":"e808e94550c42f2c314317548d4d5b8b5b759c8c872dd266767229e970be9581","./assets/essen-vHS9K8VB.js":"b18bdf8bb3ecb571f6d21bbe9986402f0d6c331da98999145a878db3ca899d81","./assets/firn-VkLIpdgE.webp":"e3938226ede21864a5a9c860850c51a4615a8ae5af6eb81cf4bf85254bf8a9b2","./assets/firn-klein-DbQcRH2r.webp":"19276882ee839cfa99345d56cb34707ff0a04a621425a0e123b8b8c725b5132a","./assets/firn-weich-BJhlCARu.webp":"e234465e7c2ebcad650da029278a35ba9205378300f900e04125c0d131778ebb","./assets/fit-parser-B0vR02pT.js":"22f79b6c7993159920f23c4d1acf464a964e5584644ea5ca5641f8f671430264","./assets/freunde-D0ifZCrm.css":"fb36a75de00d8fba22b57b8a04e16097d328dc1054764b70a9c78517eb5db35d","./assets/freunde-Dg1hN1aT.js":"ed9c57b0b3a6d126df1feb7dea5b9e689ee2ed9f05441c9206c27eebd68adb4d","./assets/gemeinsam-BeZkKYma.js":"b3388c03448bb06bf12a8dd06bab4064c34b21eeafd74ba0073676e294664db1","./assets/gemeinsam-CDJHplwv.css":"eeec0c81dc6942ac1c6ca8425261a42a1950d4f1dde3838703d93ada7b49e319","./assets/gipfel-VfLibNjp.webp":"836c2db6476cf88737d7d557253fa23015da9133da1a6f739268a7e695baa508","./assets/gipfel-klein-fe9whSwC.webp":"d1b371cd27a9619ad05d424802f35eb904bd29ec30346bdf8deedde7e561197f","./assets/gipfel-weich-BvOIbkgj.webp":"23104c69eb81f0405c3a8359f663e35be8f18b92bd8df87307f14764acbe87f8","./assets/hellbeton-BRPuVc10.webp":"69321d25697d19ec2c95a259ae2bbdf375b402b2ef8b03eb8bc83549380e8853","./assets/hellbeton-klein-CYmXdkpK.webp":"15ccca4ee9da31531d833002ef4626478cf285cb60ab2f6d9f733d504be44282","./assets/hellbeton-weich-1spqmvDf.webp":"c620a08323508cccdb3726b9d24fdb121837fd2526b49269e6148d5e3279c6e6","./assets/index-BEPkIcRy.css":"f0522e0d331e3ef26af37b94a8cf5d3fc307cee09f2ddf07278fa547377e93f0","./assets/index-Vrq_-gh-.js":"459ecb8e50969c5bbb6355ba86b4cd184a0d8ad3f5586474a1120abab88bd3f3","./assets/koerper-CLjSgLLe.js":"49ee70da96286d0c7b9000605da687eba8ef1b463d7696bd84ba62b61ed0ffc6","./assets/koerper-C_C6O3db.css":"8c24cb4dc52ba7caf91eaea64c0177e044acfe98e734a28931ebfe92399c74b9","./assets/koerper.module-CMQMLCLk.js":"7013bee7ba570722757f3188c23cf0fbfab0394fbed135df6acbf0563fdb3b47","./assets/korn-C6yZuI7S.png":"329e96a528b97ab8c56ee25c846587c4132487e19267a43f4c310534baf9a147","./assets/laden-DY8c4UUZ.js":"10f83d8739e6cb40500fd64c1563462023b85aa944790952e25db99b88c49ddd","./assets/mehr-CH7yuKnF.js":"62f46e482734ccce98e1aee3b388b8f1bfca9d3512acb3254eab81aa0973b2cb","./assets/morgenlicht-Bm7zSFvs.webp":"c430c7b620cde435979baa88606ad9a37a6717a7a801e559d556819381af462b","./assets/morgenlicht-klein-Cz_9g8bV.webp":"0b0419ceafc4680eca03314006385cf43ebfab4cd2b9ed5d5c142cede550078a","./assets/morgenlicht-weich-B8cGHLTB.webp":"4278fe6d7bcc2b70162512fdd97ca9e691fac8d878eedd493e872b80895e92a4","./assets/nebelhang-Bh8PD9X6.webp":"126d44730b9a63e3a9a51361152d2c9581b0ad9b2c6c1b1b1f385fcd18532d05","./assets/nebelhang-klein-DObdnDVn.webp":"85c6409056b64853d49a43d635543edfe461072c3affaf93fb38dbb75c57ab90","./assets/nebelhang-weich-DYV-ygNE.webp":"288f9a4510de0383dcde9a29fd5d819813640e5931ea69c26a83a2073f31c871","./assets/nebelmorgen-DAFMS0xT.webp":"a50969c9f045894d9667bc6e2e267a92943d5685eb1177630abd2ad512bb8f66","./assets/nebelmorgen-klein-Dz5-9ryB.webp":"9cdf8d21db44f8aded1771649d9ac4a9d3ac411d01cc3efc58366177177bae00","./assets/nebelmorgen-weich-Cgmnhgb9.webp":"078d49d0a5d2a2cebeb389d4eec8085b43760f14803277722a83f751d725366a","./assets/nebelwald-aaYH8GOV.webp":"3f524743ba48044e997e6ce5c0dd477bc450f1497f3547974d9045c1e299f6ab","./assets/nebelwald-klein-BkeEp1Ef.webp":"48ad159a5d341a0aa8d210db22bced0877f50ec56737e293edafd35d4e4a4fc3","./assets/nebelwald-weich-Dbcs4kJ3.webp":"4c5e3bee8e6b96c4c302f57b68d71bd0fc9ecd1e8a54fa9c13fc01cbe10f9fdf","./assets/plan-DJyTutaW.js":"58ecc118cb806f0b3fac7c426f40480b64dc3e18bfaf85327765a6d9e737002a","./assets/plan-dwrHjptx.css":"7dde2e62d2dfc091d88e9be577f72552c23fe4cfaf282c9247de83b08aef0fa3","./assets/plan.module-qtHN1Cpm.js":"4fb3efbf823e64d484b0625361d7bb44ae3d98c5387e6d19299e4ea8ba0727ea","./assets/reader-3AoHesbB.js":"b4b96fcbf488f444cba698be3eddc6dee0be5180e839998a379fbe7e5705b88a","./assets/regen-bNWcWzhA.webp":"9930215a02c9fa233f6bf82ee6e9d451cc24dc7191c582b8fe49321f53c75af2","./assets/regen-klein-BbR9GV3Q.webp":"482e1d878ce4ada4550a74d86ebd10bf5612a81e0ac86b430ed6ff36f5d4047c","./assets/regen-weich-CmyoGGF8.webp":"43454020f0c2b3c81718336594005f9e647e086a67ed7797eebd2ee3a1f0ae98","./assets/reihenfolge-Dvk-pHZk.js":"3fc82eb493d3e1ba2ed2dd9142044461c7aa35aecb1178981a39ba53dbfbe1bb","./assets/reihenfolge-lY6l0n4Q.css":"a3bf233a8ccdf3b3a509c551a4c7dcd85a76f524666f054e347f90cd51ddfb6e","./assets/rolldown-runtime-BLXQ4ufn.js":"a48dc314a578fa826f7bf2a99d74dd7a1459021e1a723eaf44bf290ec0e676d6","./assets/schiefer-B1DNsK_W.webp":"492c582853db9706c74770737335592bfd71e106ce97df13f7b3ab07564d94e6","./assets/schiefer-klein-efZ1oPHD.webp":"bac1101ef8489c94ed69b1c6b933771c284a50540231f1eaa32c8e2b0f9221dd","./assets/schiefer-weich-8oeT2TDw.webp":"1f8543f77c5a6e5529686ea1c8c3cb640300ceadca86490fb12028b7cae75ef9","./assets/stahl-DzRMW0yL.webp":"9eaf33cc73476736301b3832a68a5759730f35ca40d14870fd08a31ddb04f46d","./assets/stahl-klein-BHWHvO_9.webp":"8a8f272c31fabcf45ca71b0e5d1b6a6c094bf47d8efd9d473565104c978c31ee","./assets/stahl-weich-BTy0nC9z.webp":"8fbb76f3f64a94de04e2d31419b1946b5d1b145444b2ac54c6df9ffe24a22c13","./assets/start-CE1ojxi-.css":"9a0b3dd66ae40102a89469e4d4fa8f3e394628e270977beef222edfa08fec38f","./assets/start-CxUEpq60.js":"1c301faf92f3d76ff6b7264021078e77ea3a16028564eb15964e390780f23802","./assets/suche-DetUawZq.js":"c3bd9adee730173cb843192f07d7e41beb9bbafe923a93c92980cfe037fc26f9","./assets/training-CwLFj2Ls.js":"26e9bddfa4788404e4641c9f5c52a1cced8891737ca2edf0b2c7e6fa44617217","./assets/uhr-LpIhLh-c.js":"4557c3dabf61a6b9b559933a71b10358bc2a1d33c61ec1adcf8789d58d62040c","./assets/umplanen-Chi5IW6w.js":"95a6f8975422ef2de2a91be8edb4979756de690472d15259ef3e5896f15a0b3e","./assets/useHeute-Cnuinozt.js":"4b8788d1f456df621b8f5f1d74dc11560561c79fdf60dfb7dacf2ad902651fff","./assets/verlauf-BjqrIEf3.css":"52e00a851acb639cbfc204d9303172cdc15c1c6cc3bcc3d4ef0164490269edb8","./assets/verlauf-DlrKCUz5.js":"77075122e3b51e64669752aa66541c4d33fa95b53de0da247b275c7e565a7b48","./assets/weisssand-DmxFKHr7.webp":"b626cce169e8e737705e651d15d37b7ce594f73d7378ce2d9cdb5c46bc7ef2cc","./assets/weisssand-klein-DcWhmMwM.webp":"2f550bfb11a0c2e30b3cfea8ad07c24593b9f33dd82e35ec35f24911dc2fe40d","./assets/weisssand-weich-BukQgyhk.webp":"25db4aaaa75a025e25c7a48cca7a9a8582e9bb1985296172ad9d896e7978ff1b","./assets/zxing_reader-xXr49bmf.wasm":"98354cd653ca45dd875673c34ab4b0e995672f3eda758d6ab79a1ed8b77811f1","./datenschutz.html":"5e0f5b2e3a9e9d5ac80f988c1b861f642eb4b5a1f5558cf289d365a44b4bd64f","./index.html":"fdcb6ed22ac7052ce3a0d1780ecc74260e1f740afe528863c581df0b00e63a9b","./lizenzen.txt":"17b45bca4e1c112825d7fe7b374df3cdc4b57a40dfa29460e01f7d644714a664","./symbole/apple-touch-icon.png":"300761e26d320c63f0d462623f75bf1d03a552f828f1a3026066e0d828d8ba21","./symbole/favicon.png":"93e4ebbd5d65377b30825fdd2205d03b8c25a438f08224eabf6746366a7ab638","./symbole/symbol-192.png":"7284333e676e5cf2d324417a5847cb8a9c308f62b86e074b70701c105282d12d","./symbole/symbol-512.png":"e6edcb76a3869cf45547c205dd617035245e95af3d0a791c8c5d2360b4ed83aa","./symbole/symbol-maskierbar-512.png":"9209fd4546d6c5f83f23530f13289db0852ce0d6bf2418241451f9be70a92eae"};
// Der Name enthält den Unterpfad: Andere Seiten auf derselben Adresse haben eigene Speicher, die wir nie anfassen.
const VORSATZ = `satzwerk:${new URL(self.registration.scope).pathname}:`;
const SPEICHER = VORSATZ + VERSION;
const volleAdresse = (pfad) => new URL(pfad, self.registration.scope).href;
const START = volleAdresse('./index.html');
/** Eigene Seite neben der App: Sie darf nie durch die App ersetzt werden und gilt auch ohne Netz. */
const DATENSCHUTZ = volleAdresse('./datenschutz.html');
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
    const seite = url.href === DATENSCHUTZ ? DATENSCHUTZ : url.href === self.registration.scope || url.href === START ? START : null;
    if (!seite) return;
    e.respondWith(caches.open(SPEICHER).then((s) => s.match(seite)).then((r) => r ?? fetch(request)));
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
