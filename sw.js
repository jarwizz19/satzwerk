// Vorlage. scripts/service-worker-plugin.ts setzt beim Bauen Version und Dateiliste (Pfad → SHA-256) ein.
const VERSION = '0a0efbf96c13';
const DATEIEN = {"./app.webmanifest":"d2e9436ad2ce3b758335588dbe281c16aa30f02a12006a0a2604f425324f2495","./assets/Bildwahl-CPvmO6CR.js":"00949805be2434887073af8faea3dec768c9b0272b5278df05440ceb9ae8efb0","./assets/Bildwahl-aGt8Szrz.css":"b46825e452300ee8449fce2178f07bdea16d45a653b475f8397e4ad8118ab86a","./assets/EinheitBlatt-DIjA9RUO.js":"96f465b8b3e05654fcd468011aee1b228a449a21c2794111f63cbb44d8f1e56f","./assets/Karten-BKNzx5y0.js":"5ae7b0ca14d71f30add46097e5d416eb4006a512766b4a8adb5e777efba641ae","./assets/Karten-CzfiVOoY.css":"904af81f4041efd5c43c271aaa45e96c062d5bd8244045ff8d5ad5c9c2e29dde","./assets/Profil-CAmhRevC.js":"6bac547aa11838852d8bf05d3f760a8629a9e0c7c1b72c2dcccf619ec8bce19c","./assets/Profil-g6PS0WcC.css":"0a2c3169f0db57d67f7bdb6ce367758b2be3d54c04ff86c043a3428785d56790","./assets/Profilbild-6BhD_5l2.js":"cb5f04741fae4669ee52d14e5a7348c2c1b83987371d556fd99cfa82d9105a3f","./assets/Speicherfehler-DdI_odiY.css":"049150c62aa115466d805f469dc3bc75d1bb92aa3ffabbd989619071a0e6d1d5","./assets/Speicherfehler-DiSSNNDw.js":"e93c8a8876c326b76f67843169d96776e024bcef30476b2224ff178cee7b9f44","./assets/Tauschfrage-wc9v_a8I.js":"a0b165388795f6f229c9909132f3158f29989b4a8e6ccc6eb1ea70f04b80a9dd","./assets/Teile-CmpnN3K1.js":"65e7560fa0adfb65b4641f10c32892cb8183a4ce06bb57743a1af6a9a70f2846","./assets/barcode-D87AiiXC.js":"f99a57e6b5ec64bd1bf6672fce8be3f8842e91d494741cc6509e9bdde1ef7a41","./assets/bert-BRaoVIYS.js":"0e3e1271758422aafd199027b464f9e6c31987d4cd2227000b1d53273ada3f16","./assets/bert-C20E0e5u.js":"01aee6b7c1408bde32b041628036e0323adedd4ce5ffc9ed831b424d357b4d1f","./assets/bert-brust-C4Qfgtms.webp":"4f1f7f2895135b1884a2adcaedbe599df0538c86475ccf4a2cf5c2333afccb8f","./assets/bert-kopf-3NnC34q7.webp":"dd62d50ff1fad6e8356b0380e47eaa1b326af8b1d50e3a497b9e479844d54863","./assets/beton-DVJXPqtp.webp":"9fb7da5018fefc840561bee7be02a703a45675c594ad0f0c9400d9ca0c7cd91b","./assets/beton-klein-Dd1EnLHl.webp":"a507d230462afc4fe2adf68165081432356528f4f53cde73076f4d04d7fb377c","./assets/beton-weich-DHyUCCJw.webp":"1097d2f4bc046f8d2679858eb7a07dc5e20e60557c48accce74cc5072f67ef6c","./assets/brandung-DtcwkUbY.webp":"99a3e2ba53a182bf1353d8285e55f6246f71025a7e07c9fac54a320873696ee9","./assets/brandung-klein-DzPDsZyt.webp":"b2c04a51a47055da801728d701192384fef6dcb7186ffd3f90d07dc3d58463f2","./assets/brandung-weich-lXr11bik.webp":"caca19f8259f043087fbe33b8e37036288ff78b1446a2622f334b7a25a6fe543","./assets/daten-IUYPI9OD.js":"5b1e51961fafe932cf3ade80d9a821addef1e53e04be188134e2acab0b096846","./assets/duene-Ctd5fQ_r.webp":"b93881ccd7eac3144de8646f7dcf6a94287ebcfed3598cda13dc32bec13566b8","./assets/duene-klein-BLOli-g0.webp":"df9caf8211e06099297b54d696d789bed55aa8dd223be995611a5b048e3b953f","./assets/duene-weich-p7TGiNWz.webp":"cc23ebf70b3a970d2e876fcf5f1c8cb09397892674906143bb2cec2a2e4a4630","./assets/erinnerung-CN_lYq1P.js":"e34120be819f622989ee8f7809f373a1dea85f0474a7b93ad29fa5f4cfe4ca6e","./assets/essen-mdBTQOpc.js":"af82ae7d805a482af53ce4fab5c45ee90c32c7cfc50924e75636ddfd5d086e7f","./assets/firn-VkLIpdgE.webp":"e3938226ede21864a5a9c860850c51a4615a8ae5af6eb81cf4bf85254bf8a9b2","./assets/firn-klein-DbQcRH2r.webp":"19276882ee839cfa99345d56cb34707ff0a04a621425a0e123b8b8c725b5132a","./assets/firn-weich-BJhlCARu.webp":"e234465e7c2ebcad650da029278a35ba9205378300f900e04125c0d131778ebb","./assets/fit-parser-B0vR02pT.js":"22f79b6c7993159920f23c4d1acf464a964e5584644ea5ca5641f8f671430264","./assets/freunde-CjmgTvek.js":"78a4b63e0ad8b5540c1aee7e2621ff9ba8e2517ed630fa4653d52a0a662e2eb9","./assets/gemeinsam-CDJHplwv.css":"eeec0c81dc6942ac1c6ca8425261a42a1950d4f1dde3838703d93ada7b49e319","./assets/gemeinsam-PMXjkItY.js":"00bfa2498c027f31d23098665c9d982338829507b5645ec163d4b1a398ad748f","./assets/gipfel-VfLibNjp.webp":"836c2db6476cf88737d7d557253fa23015da9133da1a6f739268a7e695baa508","./assets/gipfel-klein-fe9whSwC.webp":"d1b371cd27a9619ad05d424802f35eb904bd29ec30346bdf8deedde7e561197f","./assets/gipfel-weich-BvOIbkgj.webp":"23104c69eb81f0405c3a8359f663e35be8f18b92bd8df87307f14764acbe87f8","./assets/hellbeton-BRPuVc10.webp":"69321d25697d19ec2c95a259ae2bbdf375b402b2ef8b03eb8bc83549380e8853","./assets/hellbeton-klein-CYmXdkpK.webp":"15ccca4ee9da31531d833002ef4626478cf285cb60ab2f6d9f733d504be44282","./assets/hellbeton-weich-1spqmvDf.webp":"c620a08323508cccdb3726b9d24fdb121837fd2526b49269e6148d5e3279c6e6","./assets/hilfen-HO8kgyc9.js":"2f482421f3af3cc2987e5c8d7336cadac8d16c60f0a30b9dee59ef02dabdf8f8","./assets/index-CIQBMjDW.js":"231cd133a6feb56dda3045136858169bea55620a80162692e14c79b700c22533","./assets/index-Iu0aydZL.css":"63a568dedcf668349b3182b7ce42eff6b4048c2eead46c112d248bc37fa2c2ba","./assets/koerper-BWPjOSDf.css":"65e4c7c2c60ab21109c233298c4f4c80541239cb931c3743479a1370d790e3b8","./assets/koerper-LacR3Rc7.js":"c006aad14be57d54b330afb9e38e64ac41cf5a1371e444ff3ab3f35cece80c34","./assets/koerper.module-CxverSYj.js":"e632797ae3d3a44cfca51fc5759cb530d0d547de631c7f8a7c0f7eb23eed56af","./assets/korn-C6yZuI7S.png":"329e96a528b97ab8c56ee25c846587c4132487e19267a43f4c310534baf9a147","./assets/laden-QKdna60L.js":"d986d72dd47f2e3f911befbead3dc17915754264f4f43365929092ccdda07e49","./assets/lesen-D7SWAHuq.js":"512d40b3da979e2828761bac4bceea8b44eef3a3d72e6391e73e1390652249d1","./assets/mehr-DI57Oqxs.js":"5511b4ab3249757865ff7c0202fe2133846b7a8f11bfd5c0c352d3fe2a047765","./assets/merken-BKrw8EXB.js":"68943c551f39c731dc89d3d54e1c21158fa84b516ea04e4fbaccb72c9bfed66c","./assets/morgenlicht-Bm7zSFvs.webp":"c430c7b620cde435979baa88606ad9a37a6717a7a801e559d556819381af462b","./assets/morgenlicht-klein-Cz_9g8bV.webp":"0b0419ceafc4680eca03314006385cf43ebfab4cd2b9ed5d5c142cede550078a","./assets/morgenlicht-weich-B8cGHLTB.webp":"4278fe6d7bcc2b70162512fdd97ca9e691fac8d878eedd493e872b80895e92a4","./assets/nebelhang-Bh8PD9X6.webp":"126d44730b9a63e3a9a51361152d2c9581b0ad9b2c6c1b1b1f385fcd18532d05","./assets/nebelhang-klein-DObdnDVn.webp":"85c6409056b64853d49a43d635543edfe461072c3affaf93fb38dbb75c57ab90","./assets/nebelhang-weich-DYV-ygNE.webp":"288f9a4510de0383dcde9a29fd5d819813640e5931ea69c26a83a2073f31c871","./assets/nebelmorgen-DAFMS0xT.webp":"a50969c9f045894d9667bc6e2e267a92943d5685eb1177630abd2ad512bb8f66","./assets/nebelmorgen-klein-Dz5-9ryB.webp":"9cdf8d21db44f8aded1771649d9ac4a9d3ac411d01cc3efc58366177177bae00","./assets/nebelmorgen-weich-Cgmnhgb9.webp":"078d49d0a5d2a2cebeb389d4eec8085b43760f14803277722a83f751d725366a","./assets/nebelwald-aaYH8GOV.webp":"3f524743ba48044e997e6ce5c0dd477bc450f1497f3547974d9045c1e299f6ab","./assets/nebelwald-klein-BkeEp1Ef.webp":"48ad159a5d341a0aa8d210db22bced0877f50ec56737e293edafd35d4e4a4fc3","./assets/nebelwald-weich-Dbcs4kJ3.webp":"4c5e3bee8e6b96c4c302f57b68d71bd0fc9ecd1e8a54fa9c13fc01cbe10f9fdf","./assets/plan-B0rc3kzZ.css":"90a8701b99b59c2a4ce2c20f5d186f9e66a6ee44b554140285a39b532b1daeec","./assets/plan-BHl3nIP1.js":"f091ad508305303c1ab28b084d77886eca8e4e1ccd4066c5510cf856dfc0a51b","./assets/plan-C592w1eZ.css":"2908a893badf65a8178f13179bfd2beaee233ae79c23e04a4c4fe57da080f807","./assets/plan.module-CfUWZwxG.js":"6cffb5abbe118f5355329eb81ac0c22ffed0db635bd86b391bf3e40e56f66e7c","./assets/reader-3AoHesbB.js":"b4b96fcbf488f444cba698be3eddc6dee0be5180e839998a379fbe7e5705b88a","./assets/regen-bNWcWzhA.webp":"9930215a02c9fa233f6bf82ee6e9d451cc24dc7191c582b8fe49321f53c75af2","./assets/regen-klein-BbR9GV3Q.webp":"482e1d878ce4ada4550a74d86ebd10bf5612a81e0ac86b430ed6ff36f5d4047c","./assets/regen-weich-CmyoGGF8.webp":"43454020f0c2b3c81718336594005f9e647e086a67ed7797eebd2ee3a1f0ae98","./assets/reihenfolge-B1xfOcpy.js":"a33373ddf23d509382b9ada768eeb4360d56afc4eb14bc5b459a232e09f96083","./assets/reihenfolge-lY6l0n4Q.css":"a3bf233a8ccdf3b3a509c551a4c7dcd85a76f524666f054e347f90cd51ddfb6e","./assets/rolldown-runtime-BLXQ4ufn.js":"a48dc314a578fa826f7bf2a99d74dd7a1459021e1a723eaf44bf290ec0e676d6","./assets/schiefer-B1DNsK_W.webp":"492c582853db9706c74770737335592bfd71e106ce97df13f7b3ab07564d94e6","./assets/schiefer-klein-efZ1oPHD.webp":"bac1101ef8489c94ed69b1c6b933771c284a50540231f1eaa32c8e2b0f9221dd","./assets/schiefer-weich-8oeT2TDw.webp":"1f8543f77c5a6e5529686ea1c8c3cb640300ceadca86490fb12028b7cae75ef9","./assets/schritt-CeEq3rpY.css":"b3f93e6404cdfd8b398a2b184bdff4a6bbc43edef81fa109b52a04ff6fb784db","./assets/schritt-D-p7kkK9.js":"3352bc7edae0650183d70ea422c4632c6c8b35c8e791de375ff87f23708063e1","./assets/stahl-DzRMW0yL.webp":"9eaf33cc73476736301b3832a68a5759730f35ca40d14870fd08a31ddb04f46d","./assets/stahl-klein-BHWHvO_9.webp":"8a8f272c31fabcf45ca71b0e5d1b6a6c094bf47d8efd9d473565104c978c31ee","./assets/stahl-weich-BTy0nC9z.webp":"8fbb76f3f64a94de04e2d31419b1946b5d1b145444b2ac54c6df9ffe24a22c13","./assets/start-DztCQ7Ag.js":"c4a8c4feebf36318ba35ce38ed14d747c8bc98605933b71ea2f73a54b917a405","./assets/suche-DZ9fcXYt.js":"5e4a48867fc74b713defa9e57420bb6a37c963318acf1bf5cc5dbf4ee98fc36a","./assets/suche-P45_mq6S.js":"221d01dcc3fb010e82635346c979e3558834b4630a57bb5be703838580ed831e","./assets/training-CLrwx88E.js":"5d2e1965f5dce7362f0cb54dbd2f0acbe3d3fd169a93f2ceac0f37a4d9907c3a","./assets/uhr-B5R4FeoQ.js":"631e17d19412f6c378657c96d2a726c3e8c09635501d1cf4b1f3836cab133ec6","./assets/useHeute-BObhxqOc.js":"79d65dc4724afc8a51d0a20a77a88a87d73954738d7fd7d7826998b557780c6a","./assets/verlauf-B3eRoH9X.js":"271ebf73d834c3156ee6c3e52caf75c42e4513b2962ef18ed9339d0d90582ebe","./assets/verlauf-BjqrIEf3.css":"52e00a851acb639cbfc204d9303172cdc15c1c6cc3bcc3d4ef0164490269edb8","./assets/weisssand-DmxFKHr7.webp":"b626cce169e8e737705e651d15d37b7ce594f73d7378ce2d9cdb5c46bc7ef2cc","./assets/weisssand-klein-DcWhmMwM.webp":"2f550bfb11a0c2e30b3cfea8ad07c24593b9f33dd82e35ec35f24911dc2fe40d","./assets/weisssand-weich-BukQgyhk.webp":"25db4aaaa75a025e25c7a48cca7a9a8582e9bb1985296172ad9d896e7978ff1b","./assets/ziel-tMfatVDC.js":"c558d7ebb9ed90119feb9e748e0002c14bbdefc4c852f685202919b120cf3167","./assets/zxing_reader-xXr49bmf.wasm":"98354cd653ca45dd875673c34ab4b0e995672f3eda758d6ab79a1ed8b77811f1","./datenschutz.html":"8dc3afa4d43f5ecbef0adecd95975ddc2899c8ee56bb5671ed76a4fba53d1a02","./index.html":"a669cc043cb834e04c2b7c4a32e36e8fbcaf6e50fb157aa0a1a019197733ae54","./lizenzen.txt":"17b45bca4e1c112825d7fe7b374df3cdc4b57a40dfa29460e01f7d644714a664","./symbole/apple-touch-icon.png":"300761e26d320c63f0d462623f75bf1d03a552f828f1a3026066e0d828d8ba21","./symbole/favicon.png":"93e4ebbd5d65377b30825fdd2205d03b8c25a438f08224eabf6746366a7ab638","./symbole/symbol-192.png":"7284333e676e5cf2d324417a5847cb8a9c308f62b86e074b70701c105282d12d","./symbole/symbol-512.png":"e6edcb76a3869cf45547c205dd617035245e95af3d0a791c8c5d2360b4ed83aa","./symbole/symbol-maskierbar-512.png":"9209fd4546d6c5f83f23530f13289db0852ce0d6bf2418241451f9be70a92eae"};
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
