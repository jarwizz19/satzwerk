// Vorlage. scripts/service-worker-plugin.ts setzt beim Bauen Version und Dateiliste (Pfad → SHA-256) ein.
const VERSION = '1841078cae96';
const DATEIEN = {"./app.webmanifest":"d2e9436ad2ce3b758335588dbe281c16aa30f02a12006a0a2604f425324f2495","./assets/Bildwahl-BUi9My3l.js":"44ec37537073c7a9d8db23fe9053f87879bd7a5f570468a3547aca50c90a6d2e","./assets/Bildwahl-aGt8Szrz.css":"b46825e452300ee8449fce2178f07bdea16d45a653b475f8397e4ad8118ab86a","./assets/EinheitBlatt-zsaMtxoi.js":"2c4cd99eeb504738a391360e97ea9cb4ff424f450906149159e3a2614fbafece","./assets/Karten-CzfiVOoY.css":"904af81f4041efd5c43c271aaa45e96c062d5bd8244045ff8d5ad5c9c2e29dde","./assets/Karten-biGt0q_q.js":"ec121dad691e2a42cc6eacf042a21c8d085b9cccb41227ae58b87d2ca8a2093d","./assets/Profil-D0clSP5s.js":"39c91b49c08f1766adc8fcdc210053f2333de0bf3349681dfe939b546bee7a2b","./assets/Profil-g6PS0WcC.css":"0a2c3169f0db57d67f7bdb6ce367758b2be3d54c04ff86c043a3428785d56790","./assets/Profilbild-BveOoBLq.js":"90e0cde5e65978b026395ce4cbeab6e0a478a5190219ce1f288b125cd6c1086f","./assets/Speicherfehler-DdI_odiY.css":"049150c62aa115466d805f469dc3bc75d1bb92aa3ffabbd989619071a0e6d1d5","./assets/Speicherfehler-tfA1shbF.js":"6d93bcc53682e87ef609ffa4916f783887459915e7a9f00da14082733838051f","./assets/Tauschfrage-CxueWLY_.js":"44c49731f397f9e50c643d3e1164d147728149150c2106e436fc6bf5719de521","./assets/Teile-pUcHiO4z.js":"b5fd763a95ada4a29b17e0cf30ccab21cb5bd732d5cf5da6dd9d23c4c24a2c9f","./assets/barcode-Dm7KxOZn.js":"16db8b8bdfe96f67b6e734410393da3314a1d3dc52060629f874838a3396722f","./assets/bert-CsH0NCxl.js":"38a97e9bf49660953e6d9531eaaf86687171ed340f70de9eb2aa90c1be5b618c","./assets/bert-NyAyhtOa.js":"7ae31ae4e976abade6acd76ca1460bfd5ddf4bf8c455489ef43255bbda870ec8","./assets/bert-brust-C4Qfgtms.webp":"4f1f7f2895135b1884a2adcaedbe599df0538c86475ccf4a2cf5c2333afccb8f","./assets/bert-kopf-3NnC34q7.webp":"dd62d50ff1fad6e8356b0380e47eaa1b326af8b1d50e3a497b9e479844d54863","./assets/beton-DVJXPqtp.webp":"9fb7da5018fefc840561bee7be02a703a45675c594ad0f0c9400d9ca0c7cd91b","./assets/beton-klein-Dd1EnLHl.webp":"a507d230462afc4fe2adf68165081432356528f4f53cde73076f4d04d7fb377c","./assets/beton-weich-DHyUCCJw.webp":"1097d2f4bc046f8d2679858eb7a07dc5e20e60557c48accce74cc5072f67ef6c","./assets/brandung-DtcwkUbY.webp":"99a3e2ba53a182bf1353d8285e55f6246f71025a7e07c9fac54a320873696ee9","./assets/brandung-klein-DzPDsZyt.webp":"b2c04a51a47055da801728d701192384fef6dcb7186ffd3f90d07dc3d58463f2","./assets/brandung-weich-lXr11bik.webp":"caca19f8259f043087fbe33b8e37036288ff78b1446a2622f334b7a25a6fe543","./assets/daten-CExdjgZB.js":"58c4a5aadbaafd1d1917999cb2a06b048e58ee5cd4be9a6f30e1bb26cbe47eaa","./assets/duene-Ctd5fQ_r.webp":"b93881ccd7eac3144de8646f7dcf6a94287ebcfed3598cda13dc32bec13566b8","./assets/duene-klein-BLOli-g0.webp":"df9caf8211e06099297b54d696d789bed55aa8dd223be995611a5b048e3b953f","./assets/duene-weich-p7TGiNWz.webp":"cc23ebf70b3a970d2e876fcf5f1c8cb09397892674906143bb2cec2a2e4a4630","./assets/erinnerung-DXkylPvO.js":"cab3fee9dd0b033cfc79fbe8b619cd3561bfd6b856adfdb4a09183744bca1f46","./assets/essen-BgJf_iEh.js":"c2c2d9c2362e4421798843a71902d5dbc3189ece7b983dbad0c076051cb84bcc","./assets/firn-VkLIpdgE.webp":"e3938226ede21864a5a9c860850c51a4615a8ae5af6eb81cf4bf85254bf8a9b2","./assets/firn-klein-DbQcRH2r.webp":"19276882ee839cfa99345d56cb34707ff0a04a621425a0e123b8b8c725b5132a","./assets/firn-weich-BJhlCARu.webp":"e234465e7c2ebcad650da029278a35ba9205378300f900e04125c0d131778ebb","./assets/fit-parser-B0vR02pT.js":"22f79b6c7993159920f23c4d1acf464a964e5584644ea5ca5641f8f671430264","./assets/freunde-tqXmKSL9.js":"3921f2c428e400a5e9eed556c38ef9b5c156370bb2821e574766886b9b0129f8","./assets/gemeinsam-CDJHplwv.css":"eeec0c81dc6942ac1c6ca8425261a42a1950d4f1dde3838703d93ada7b49e319","./assets/gemeinsam-DvCwqpJZ.js":"9ce7363aca357fb6cc6f0dbc8accd1079a1cc4847c6fc224e392a135fb177d06","./assets/gipfel-VfLibNjp.webp":"836c2db6476cf88737d7d557253fa23015da9133da1a6f739268a7e695baa508","./assets/gipfel-klein-fe9whSwC.webp":"d1b371cd27a9619ad05d424802f35eb904bd29ec30346bdf8deedde7e561197f","./assets/gipfel-weich-BvOIbkgj.webp":"23104c69eb81f0405c3a8359f663e35be8f18b92bd8df87307f14764acbe87f8","./assets/hellbeton-BRPuVc10.webp":"69321d25697d19ec2c95a259ae2bbdf375b402b2ef8b03eb8bc83549380e8853","./assets/hellbeton-klein-CYmXdkpK.webp":"15ccca4ee9da31531d833002ef4626478cf285cb60ab2f6d9f733d504be44282","./assets/hellbeton-weich-1spqmvDf.webp":"c620a08323508cccdb3726b9d24fdb121837fd2526b49269e6148d5e3279c6e6","./assets/hilfen-BLAg7TGK.js":"824b021f45834481777aeaf34ee0c569ac5ebe8aba650f062a2d2a6cf0cfa17d","./assets/index-CHR6Ml1p.js":"07750d505f492ad6ed208c8de4b803edcf71e5675b73cb0ceae77cbb9a965b33","./assets/index-CarzFJfV.css":"9e545405fce651238273a40c29b0b829339a683d18799a267d68bc8f9eb627d8","./assets/koerper-BWPjOSDf.css":"65e4c7c2c60ab21109c233298c4f4c80541239cb931c3743479a1370d790e3b8","./assets/koerper-DtZ1r3Tx.js":"38ec4caf01d26e7ae0e4d8d6be3c3f234efc23f68f358635b664f00a57479d81","./assets/koerper.module-DFhYIRkD.js":"ce188f694452e1599759358dada17f4c612fcc606246f25d62abc9be9adef7f3","./assets/korn-C6yZuI7S.png":"329e96a528b97ab8c56ee25c846587c4132487e19267a43f4c310534baf9a147","./assets/laden-Bia5tK7c.js":"8698a03fa4ed864e014f49cef1a874d83fcb7616be21c62241a348bc66e61ff1","./assets/lesen-C8F34bVG.js":"908fbafb0dfc54e5b10a46b51129879135691e1ee313ff4edbe65f732fac2a1f","./assets/mehr-Dl40C026.js":"721492bd34a7929419f24363bd11831ee86943fbc7c904a4893a593f4fbb6290","./assets/merken-BFxy1c0r.js":"59ad158e6e3d2422c2276a038d6556d544c072752fcae08109f3f7a7abc26647","./assets/morgenlicht-Bm7zSFvs.webp":"c430c7b620cde435979baa88606ad9a37a6717a7a801e559d556819381af462b","./assets/morgenlicht-klein-Cz_9g8bV.webp":"0b0419ceafc4680eca03314006385cf43ebfab4cd2b9ed5d5c142cede550078a","./assets/morgenlicht-weich-B8cGHLTB.webp":"4278fe6d7bcc2b70162512fdd97ca9e691fac8d878eedd493e872b80895e92a4","./assets/nebelhang-Bh8PD9X6.webp":"126d44730b9a63e3a9a51361152d2c9581b0ad9b2c6c1b1b1f385fcd18532d05","./assets/nebelhang-klein-DObdnDVn.webp":"85c6409056b64853d49a43d635543edfe461072c3affaf93fb38dbb75c57ab90","./assets/nebelhang-weich-DYV-ygNE.webp":"288f9a4510de0383dcde9a29fd5d819813640e5931ea69c26a83a2073f31c871","./assets/nebelmorgen-DAFMS0xT.webp":"a50969c9f045894d9667bc6e2e267a92943d5685eb1177630abd2ad512bb8f66","./assets/nebelmorgen-klein-Dz5-9ryB.webp":"9cdf8d21db44f8aded1771649d9ac4a9d3ac411d01cc3efc58366177177bae00","./assets/nebelmorgen-weich-Cgmnhgb9.webp":"078d49d0a5d2a2cebeb389d4eec8085b43760f14803277722a83f751d725366a","./assets/nebelwald-aaYH8GOV.webp":"3f524743ba48044e997e6ce5c0dd477bc450f1497f3547974d9045c1e299f6ab","./assets/nebelwald-klein-BkeEp1Ef.webp":"48ad159a5d341a0aa8d210db22bced0877f50ec56737e293edafd35d4e4a4fc3","./assets/nebelwald-weich-Dbcs4kJ3.webp":"4c5e3bee8e6b96c4c302f57b68d71bd0fc9ecd1e8a54fa9c13fc01cbe10f9fdf","./assets/plan-B0rc3kzZ.css":"90a8701b99b59c2a4ce2c20f5d186f9e66a6ee44b554140285a39b532b1daeec","./assets/plan-C592w1eZ.css":"2908a893badf65a8178f13179bfd2beaee233ae79c23e04a4c4fe57da080f807","./assets/plan-DXeC9zgk.js":"dc2a642d0d597f1b7eae07f08a825f0fbec38c9a7238f082fa1dc4a016c342a8","./assets/plan.module-CfUWZwxG.js":"6cffb5abbe118f5355329eb81ac0c22ffed0db635bd86b391bf3e40e56f66e7c","./assets/reader-3AoHesbB.js":"b4b96fcbf488f444cba698be3eddc6dee0be5180e839998a379fbe7e5705b88a","./assets/regen-bNWcWzhA.webp":"9930215a02c9fa233f6bf82ee6e9d451cc24dc7191c582b8fe49321f53c75af2","./assets/regen-klein-BbR9GV3Q.webp":"482e1d878ce4ada4550a74d86ebd10bf5612a81e0ac86b430ed6ff36f5d4047c","./assets/regen-weich-CmyoGGF8.webp":"43454020f0c2b3c81718336594005f9e647e086a67ed7797eebd2ee3a1f0ae98","./assets/reihenfolge-HcO3D993.js":"b0c4c7a0b94d41a435d36ab9035212dc2f0d63cb615f242e52ae187c14f1b0a8","./assets/reihenfolge-lY6l0n4Q.css":"a3bf233a8ccdf3b3a509c551a4c7dcd85a76f524666f054e347f90cd51ddfb6e","./assets/rolldown-runtime-BLXQ4ufn.js":"a48dc314a578fa826f7bf2a99d74dd7a1459021e1a723eaf44bf290ec0e676d6","./assets/schiefer-B1DNsK_W.webp":"492c582853db9706c74770737335592bfd71e106ce97df13f7b3ab07564d94e6","./assets/schiefer-klein-efZ1oPHD.webp":"bac1101ef8489c94ed69b1c6b933771c284a50540231f1eaa32c8e2b0f9221dd","./assets/schiefer-weich-8oeT2TDw.webp":"1f8543f77c5a6e5529686ea1c8c3cb640300ceadca86490fb12028b7cae75ef9","./assets/schritt-BFBtrjWw.js":"a9e8dcc483f4f2308f1932d6ddfbde9fbe6702569761ecd2cf17ee9b5c9e1644","./assets/schritt-CeEq3rpY.css":"b3f93e6404cdfd8b398a2b184bdff4a6bbc43edef81fa109b52a04ff6fb784db","./assets/stahl-DzRMW0yL.webp":"9eaf33cc73476736301b3832a68a5759730f35ca40d14870fd08a31ddb04f46d","./assets/stahl-klein-BHWHvO_9.webp":"8a8f272c31fabcf45ca71b0e5d1b6a6c094bf47d8efd9d473565104c978c31ee","./assets/stahl-weich-BTy0nC9z.webp":"8fbb76f3f64a94de04e2d31419b1946b5d1b145444b2ac54c6df9ffe24a22c13","./assets/start-C-kMg6h2.js":"e60e21f684643cc196d47e728ebb6bf1bfe9b14b024993fdf4c9171f805916b3","./assets/suche-DG5WwW48.js":"fb685b968b97f3f6429c40484a3e759876c88b58a436f1e5fbe94e373b80b94c","./assets/suche-al9vHZqi.js":"ddcbf1cb5e754f687d813c198c7cbd6313c377b8877f44f0a7e472dc64e1cff8","./assets/training-Z6Ue_ZgQ.js":"a68fa9a0475164cf8fe5360c88c1d4ba6a36efc22c6a9204630ff9d6bb7532f9","./assets/uhr-DJjjzny-.js":"0dc33b97f7e12279b0fd2427eaecd459368637a4b1dd332d6997787d4e77f816","./assets/useHeute-B6hqmUDd.js":"7f32d87ac80218326bf23ae7bf0ec66a97b04b93bbd5d44dc3e83edfdb957c19","./assets/verlauf-BjqrIEf3.css":"52e00a851acb639cbfc204d9303172cdc15c1c6cc3bcc3d4ef0164490269edb8","./assets/verlauf-eJsx4i5-.js":"00b7c4935de2f73c1d7159531013030f3d0971b04ed0729ff20ad470cfda6507","./assets/weisssand-DmxFKHr7.webp":"b626cce169e8e737705e651d15d37b7ce594f73d7378ce2d9cdb5c46bc7ef2cc","./assets/weisssand-klein-DcWhmMwM.webp":"2f550bfb11a0c2e30b3cfea8ad07c24593b9f33dd82e35ec35f24911dc2fe40d","./assets/weisssand-weich-BukQgyhk.webp":"25db4aaaa75a025e25c7a48cca7a9a8582e9bb1985296172ad9d896e7978ff1b","./assets/ziel-Bnx_6It5.js":"a5ea6b0fe0bb8dd9664136adeded57d29b656b1945b660a5f8bf0f17cc974615","./assets/zxing_reader-xXr49bmf.wasm":"98354cd653ca45dd875673c34ab4b0e995672f3eda758d6ab79a1ed8b77811f1","./datenschutz.html":"5d409431809ac21aee02d9d93496640c56c698da52ba5cf63abedd1e21aa5287","./index.html":"85c08c5e6c41885a813477cd29edda163fab1a4e567702ec1464e30aaa319997","./lizenzen.txt":"17b45bca4e1c112825d7fe7b374df3cdc4b57a40dfa29460e01f7d644714a664","./symbole/apple-touch-icon.png":"300761e26d320c63f0d462623f75bf1d03a552f828f1a3026066e0d828d8ba21","./symbole/favicon.png":"93e4ebbd5d65377b30825fdd2205d03b8c25a438f08224eabf6746366a7ab638","./symbole/symbol-192.png":"7284333e676e5cf2d324417a5847cb8a9c308f62b86e074b70701c105282d12d","./symbole/symbol-512.png":"e6edcb76a3869cf45547c205dd617035245e95af3d0a791c8c5d2360b4ed83aa","./symbole/symbol-maskierbar-512.png":"9209fd4546d6c5f83f23530f13289db0852ce0d6bf2418241451f9be70a92eae"};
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
