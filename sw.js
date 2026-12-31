// Vorlage. scripts/service-worker-plugin.ts setzt beim Bauen Version und Dateiliste (Pfad → SHA-256) ein.
const VERSION = 'b4ee7ef91c44';
const DATEIEN = {"./app.webmanifest":"d2e9436ad2ce3b758335588dbe281c16aa30f02a12006a0a2604f425324f2495","./assets/Bildwahl-DTqvy9xR.js":"d0b8979d28012f087c27ed82cfccf81a8fb64391418e042a8852421e56215257","./assets/Bildwahl-aGt8Szrz.css":"b46825e452300ee8449fce2178f07bdea16d45a653b475f8397e4ad8118ab86a","./assets/EinheitBlatt-C04mSyMD.js":"389938e82c9033acb8e02f945841e0e7c0e7c6c86e2802c183c0c50a18c782f8","./assets/Karten-C4MMJZ3k.js":"c36d39fd89e95a9d9680ed38650e0edf53691d6effd090f591d5148fabe1ac03","./assets/Karten-CzfiVOoY.css":"904af81f4041efd5c43c271aaa45e96c062d5bd8244045ff8d5ad5c9c2e29dde","./assets/Profil-TTLw0cOv.js":"2341eb527b75155d9f8ca35bf7f57e50ef1885ea89c8ffafbdfa33d34a80999d","./assets/Profilbild-cgDY5HJP.js":"36abb360f16a5c0ffc2b3d2b9da04fb90223f85b9a279ef5f499669f6559bb08","./assets/Speicherfehler-DNeRgLmT.js":"9710eabdf5956517a2c5ffc27f0a20607c9e87bfe5f5530cc956ef33f494167b","./assets/Speicherfehler-DvnI_wvm.css":"fa7bc657e009a11bff55f9aa571e1b963dcb29cb234695aba0865cbe63052fae","./assets/Tauschfrage-CL7svInU.js":"ddc967775e49b1f39dc025edc0881a82dc33e241838f8f2fb8d9f032cd63d475","./assets/Teile-BQphcluf.js":"3dbbd5c44142409b9cc74a32e97183f3a744de1f8787b591e4af0817f92b02db","./assets/barcode-Df1KRheD.js":"f028a138d00fa13a84a3b125a9c2c3795e6b08be2fa6ac2e6d23d329bbe3029b","./assets/bert-DwZIoKDk.js":"7ee5a7c7bde6a1bab94af3ecde0ca6d979ec82314193caa8b315c6a977f86066","./assets/bert-aJyOMmPu.js":"102fda295c3d9f032b144e3794feb91f7ece6564b0cdf13d0c2c836e752edf4a","./assets/bert-brust-C4Qfgtms.webp":"4f1f7f2895135b1884a2adcaedbe599df0538c86475ccf4a2cf5c2333afccb8f","./assets/bert-kopf-3NnC34q7.webp":"dd62d50ff1fad6e8356b0380e47eaa1b326af8b1d50e3a497b9e479844d54863","./assets/beton-DVJXPqtp.webp":"9fb7da5018fefc840561bee7be02a703a45675c594ad0f0c9400d9ca0c7cd91b","./assets/beton-klein-Dd1EnLHl.webp":"a507d230462afc4fe2adf68165081432356528f4f53cde73076f4d04d7fb377c","./assets/beton-weich-DHyUCCJw.webp":"1097d2f4bc046f8d2679858eb7a07dc5e20e60557c48accce74cc5072f67ef6c","./assets/brandung-DtcwkUbY.webp":"99a3e2ba53a182bf1353d8285e55f6246f71025a7e07c9fac54a320873696ee9","./assets/brandung-klein-DzPDsZyt.webp":"b2c04a51a47055da801728d701192384fef6dcb7186ffd3f90d07dc3d58463f2","./assets/brandung-weich-lXr11bik.webp":"caca19f8259f043087fbe33b8e37036288ff78b1446a2622f334b7a25a6fe543","./assets/duene-Ctd5fQ_r.webp":"b93881ccd7eac3144de8646f7dcf6a94287ebcfed3598cda13dc32bec13566b8","./assets/duene-klein-BLOli-g0.webp":"df9caf8211e06099297b54d696d789bed55aa8dd223be995611a5b048e3b953f","./assets/duene-weich-p7TGiNWz.webp":"cc23ebf70b3a970d2e876fcf5f1c8cb09397892674906143bb2cec2a2e4a4630","./assets/erinnerung-C2SWr57K.js":"5a522afe63302a72a83da4794e75efb2d42136d7f49f0b8ab95bb9f10ab09b6e","./assets/essen-CXGdQmW4.js":"9f971512bd101e128880207989648d69442ace4c2b8f62758842142d9a77535a","./assets/firn-VkLIpdgE.webp":"e3938226ede21864a5a9c860850c51a4615a8ae5af6eb81cf4bf85254bf8a9b2","./assets/firn-klein-DbQcRH2r.webp":"19276882ee839cfa99345d56cb34707ff0a04a621425a0e123b8b8c725b5132a","./assets/firn-weich-BJhlCARu.webp":"e234465e7c2ebcad650da029278a35ba9205378300f900e04125c0d131778ebb","./assets/fit-parser-B0vR02pT.js":"22f79b6c7993159920f23c4d1acf464a964e5584644ea5ca5641f8f671430264","./assets/freunde-RujNCDak.js":"2f5899179e81d0b5df3f5728291e2a3755a5af899b80b36cfad14c4b74485a00","./assets/gemeinsam-CDJHplwv.css":"eeec0c81dc6942ac1c6ca8425261a42a1950d4f1dde3838703d93ada7b49e319","./assets/gemeinsam-CJZZpiL9.js":"e533c20e04729b301442a94988aee27b4197011e7f33d335496741bdd266f1e0","./assets/gipfel-VfLibNjp.webp":"836c2db6476cf88737d7d557253fa23015da9133da1a6f739268a7e695baa508","./assets/gipfel-klein-fe9whSwC.webp":"d1b371cd27a9619ad05d424802f35eb904bd29ec30346bdf8deedde7e561197f","./assets/gipfel-weich-BvOIbkgj.webp":"23104c69eb81f0405c3a8359f663e35be8f18b92bd8df87307f14764acbe87f8","./assets/hellbeton-BRPuVc10.webp":"69321d25697d19ec2c95a259ae2bbdf375b402b2ef8b03eb8bc83549380e8853","./assets/hellbeton-klein-CYmXdkpK.webp":"15ccca4ee9da31531d833002ef4626478cf285cb60ab2f6d9f733d504be44282","./assets/hellbeton-weich-1spqmvDf.webp":"c620a08323508cccdb3726b9d24fdb121837fd2526b49269e6148d5e3279c6e6","./assets/hilfen-CFAw-_E3.js":"7016918218ea74728ff07f3ad948dbf55311d30d87af8bacd7c0ec05660d9839","./assets/index-CT4Drxzw.css":"a91166c4609bbe5e09934e5e6005ca20fd375f0edaa1d6d754d12ad07d078014","./assets/index-HDkFuW5X.js":"7fd62c0662d47ff30306c05e7017482bcb7c3e5091d06f206a6014de4adda850","./assets/koerper-BWPjOSDf.css":"65e4c7c2c60ab21109c233298c4f4c80541239cb931c3743479a1370d790e3b8","./assets/koerper-DCFAqLv4.js":"7863f1921d3889b7e12c631b1241e97f672e6ed7c3e8fba94c71dd451a0da44d","./assets/koerper.module-6uJj0lsB.js":"18fbc5ad7b2af715d3df8fd29ea83a15991db96d108b1f52e4a87feebac62ad2","./assets/korn-C6yZuI7S.png":"329e96a528b97ab8c56ee25c846587c4132487e19267a43f4c310534baf9a147","./assets/laden-CzXcVfkA.js":"78efd21c6a47bcc51c26622c7151ab70ce64ca16db17db20893e5d0746b19661","./assets/lesen-DBS8n0tE.js":"31b0e68781e1082ee7ba9832338dc27694e485262fb23ca48ee0d9ca6cf6d882","./assets/mehr-BRILCfvE.js":"c7da2d15ccd2d2d81fca7d669631a0044045ed90a28fc413c7cef55795b3aa0b","./assets/merken-bBE-0_RC.js":"ddbdcbe4cec6e6a5aa1dee54514641e3af4f5d022dfaf8c6d5194ddca18bcadd","./assets/morgenlicht-Bm7zSFvs.webp":"c430c7b620cde435979baa88606ad9a37a6717a7a801e559d556819381af462b","./assets/morgenlicht-klein-Cz_9g8bV.webp":"0b0419ceafc4680eca03314006385cf43ebfab4cd2b9ed5d5c142cede550078a","./assets/morgenlicht-weich-B8cGHLTB.webp":"4278fe6d7bcc2b70162512fdd97ca9e691fac8d878eedd493e872b80895e92a4","./assets/nebelhang-Bh8PD9X6.webp":"126d44730b9a63e3a9a51361152d2c9581b0ad9b2c6c1b1b1f385fcd18532d05","./assets/nebelhang-klein-DObdnDVn.webp":"85c6409056b64853d49a43d635543edfe461072c3affaf93fb38dbb75c57ab90","./assets/nebelhang-weich-DYV-ygNE.webp":"288f9a4510de0383dcde9a29fd5d819813640e5931ea69c26a83a2073f31c871","./assets/nebelmorgen-DAFMS0xT.webp":"a50969c9f045894d9667bc6e2e267a92943d5685eb1177630abd2ad512bb8f66","./assets/nebelmorgen-klein-Dz5-9ryB.webp":"9cdf8d21db44f8aded1771649d9ac4a9d3ac411d01cc3efc58366177177bae00","./assets/nebelmorgen-weich-Cgmnhgb9.webp":"078d49d0a5d2a2cebeb389d4eec8085b43760f14803277722a83f751d725366a","./assets/nebelwald-aaYH8GOV.webp":"3f524743ba48044e997e6ce5c0dd477bc450f1497f3547974d9045c1e299f6ab","./assets/nebelwald-klein-BkeEp1Ef.webp":"48ad159a5d341a0aa8d210db22bced0877f50ec56737e293edafd35d4e4a4fc3","./assets/nebelwald-weich-Dbcs4kJ3.webp":"4c5e3bee8e6b96c4c302f57b68d71bd0fc9ecd1e8a54fa9c13fc01cbe10f9fdf","./assets/plan-BL2n8Ezg.css":"281399b68a18096f68090203f8d30c98f7d444d9d88d7a72b1f1bf4a79669dd6","./assets/plan-G60rHJHF.js":"4ee7448b001337355f6a069354fec77759326cce60d66e0cbecca1408da4b70e","./assets/plan-bQNqUgOI.css":"93fa581c8a4d28816cdb9c232bd813f5416bfa85e3ec95cbf12eadd8e25f2589","./assets/plan.module-BKD3QVlc.js":"fa377ee1c2f05c406a636be0088571bac63903cc261e69bb082e1fb530519aa8","./assets/reader-3AoHesbB.js":"b4b96fcbf488f444cba698be3eddc6dee0be5180e839998a379fbe7e5705b88a","./assets/regen-bNWcWzhA.webp":"9930215a02c9fa233f6bf82ee6e9d451cc24dc7191c582b8fe49321f53c75af2","./assets/regen-klein-BbR9GV3Q.webp":"482e1d878ce4ada4550a74d86ebd10bf5612a81e0ac86b430ed6ff36f5d4047c","./assets/regen-weich-CmyoGGF8.webp":"43454020f0c2b3c81718336594005f9e647e086a67ed7797eebd2ee3a1f0ae98","./assets/reihenfolge-CVmXzTkK.js":"e36b739f26c63275c4877c5fb9ff1d6b03ac82080fb729a86f1a3cf3c376e84c","./assets/reihenfolge-lY6l0n4Q.css":"a3bf233a8ccdf3b3a509c551a4c7dcd85a76f524666f054e347f90cd51ddfb6e","./assets/rolldown-runtime-BLXQ4ufn.js":"a48dc314a578fa826f7bf2a99d74dd7a1459021e1a723eaf44bf290ec0e676d6","./assets/schiefer-B1DNsK_W.webp":"492c582853db9706c74770737335592bfd71e106ce97df13f7b3ab07564d94e6","./assets/schiefer-klein-efZ1oPHD.webp":"bac1101ef8489c94ed69b1c6b933771c284a50540231f1eaa32c8e2b0f9221dd","./assets/schiefer-weich-8oeT2TDw.webp":"1f8543f77c5a6e5529686ea1c8c3cb640300ceadca86490fb12028b7cae75ef9","./assets/schritt-BxzR8_iD.js":"d01e40dabb8cf84e70fc557c7534607b3600c6ecc6043aeb72de3f102de875bb","./assets/stahl-DzRMW0yL.webp":"9eaf33cc73476736301b3832a68a5759730f35ca40d14870fd08a31ddb04f46d","./assets/stahl-klein-BHWHvO_9.webp":"8a8f272c31fabcf45ca71b0e5d1b6a6c094bf47d8efd9d473565104c978c31ee","./assets/stahl-weich-BTy0nC9z.webp":"8fbb76f3f64a94de04e2d31419b1946b5d1b145444b2ac54c6df9ffe24a22c13","./assets/start-HZ2MMSE0.js":"1be8685913cec1b33b039a91941474eccfc338e639a7224e83efaf04c320fd09","./assets/suche-D5N6ZEHn.js":"f04f4a45ad6cb5a6a56af04602207fb4f75864a36e94d4b3d6f8b262e7ab7155","./assets/suche-TF23y6Cw.js":"f24f7690bfe067c4ee5a6429ad0aaebac24c8be7577ac1c043ebf5554779e4c9","./assets/training-CTmAJSS6.js":"2bb08df3643438fc7f7266c75795f07848df9ae88cb6ddaf1b1f59cfd4b14929","./assets/uhr-CPiTyNtP.js":"66fbb7573e9f2d66541a42f52a38c4e8c184167d6d18e1011c2c5301a384d609","./assets/verlauf-BjqrIEf3.css":"52e00a851acb639cbfc204d9303172cdc15c1c6cc3bcc3d4ef0164490269edb8","./assets/verlauf-DP6IuO8m.js":"f8b9c08a6c8367f14b920af2da3038cd207491cc2d2152aa5e2ab3f89d6f260c","./assets/weisssand-DmxFKHr7.webp":"b626cce169e8e737705e651d15d37b7ce594f73d7378ce2d9cdb5c46bc7ef2cc","./assets/weisssand-klein-DcWhmMwM.webp":"2f550bfb11a0c2e30b3cfea8ad07c24593b9f33dd82e35ec35f24911dc2fe40d","./assets/weisssand-weich-BukQgyhk.webp":"25db4aaaa75a025e25c7a48cca7a9a8582e9bb1985296172ad9d896e7978ff1b","./assets/zxing_reader-xXr49bmf.wasm":"98354cd653ca45dd875673c34ab4b0e995672f3eda758d6ab79a1ed8b77811f1","./datenschutz.html":"973c30e9b32c1b820cca6a6b1d5a7027a573a4ca2acb76ddb5190202884f4254","./index.html":"dd86cd97c2b86e3c3e15544369ee028e8efb340d6680bf056263b53071376d65","./lizenzen.txt":"17b45bca4e1c112825d7fe7b374df3cdc4b57a40dfa29460e01f7d644714a664","./symbole/apple-touch-icon.png":"300761e26d320c63f0d462623f75bf1d03a552f828f1a3026066e0d828d8ba21","./symbole/favicon.png":"93e4ebbd5d65377b30825fdd2205d03b8c25a438f08224eabf6746366a7ab638","./symbole/symbol-192.png":"7284333e676e5cf2d324417a5847cb8a9c308f62b86e074b70701c105282d12d","./symbole/symbol-512.png":"e6edcb76a3869cf45547c205dd617035245e95af3d0a791c8c5d2360b4ed83aa","./symbole/symbol-maskierbar-512.png":"9209fd4546d6c5f83f23530f13289db0852ce0d6bf2418241451f9be70a92eae"};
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
