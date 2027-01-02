// Vorlage. scripts/service-worker-plugin.ts setzt beim Bauen Version und Dateiliste (Pfad → SHA-256) ein.
const VERSION = 'b156d5633e37';
const DATEIEN = {"./app.webmanifest":"d2e9436ad2ce3b758335588dbe281c16aa30f02a12006a0a2604f425324f2495","./assets/Bildwahl-DbIZGXyD.js":"60a603ec106903bd433c3b51bf62250cac4499cc8e582f9694bf80058ab93ae5","./assets/Bildwahl-aGt8Szrz.css":"b46825e452300ee8449fce2178f07bdea16d45a653b475f8397e4ad8118ab86a","./assets/EinheitBlatt-D5YFIj-P.js":"b6ffbbc10d61baeaeb003f2dcaa1c08491470289746db37eaace50d63c287f96","./assets/Karten-CzfiVOoY.css":"904af81f4041efd5c43c271aaa45e96c062d5bd8244045ff8d5ad5c9c2e29dde","./assets/Karten-DeeGCIoC.js":"4637dbde039c79565f9e25ee09ee88d6b2be8a134f6d33e01aa32d50a990646b","./assets/Profil-DY6VcIt_.js":"e65227b4b9f0c68f2868f728437419f2a9426f708277355565024821ffc86d4d","./assets/Profil-g6PS0WcC.css":"0a2c3169f0db57d67f7bdb6ce367758b2be3d54c04ff86c043a3428785d56790","./assets/Profilbild-CG0-TeCf.js":"7a630db8931994a71eda296ca7ef7cb25c724a7ba4dcfe3a3ceda83213cc0457","./assets/Speicherfehler-D10bFrOh.js":"929a0289cfaa37d1ca490364e0def2f1127122c0cc939fd370f81021a297b30d","./assets/Speicherfehler-DdI_odiY.css":"049150c62aa115466d805f469dc3bc75d1bb92aa3ffabbd989619071a0e6d1d5","./assets/Tauschfrage-Bes_i2_q.js":"3d31af13adba54facfb64cbcae019ced1bb70981b5f3c4f5eaaa86d6079b057f","./assets/Teile-cbi2cg8_.js":"3b22dbe075066098e7b37d4d27a17f132e926aa772ef060df67308d496f4968f","./assets/barcode-DSuGxt_G.js":"e1b11f1869f113710bd66d3103906b31c9b7254ffd200c353527eb3726aa5554","./assets/bert-C-r1k4Rz.js":"6459952a591bdbe9b7c6363ef74fce5122c0672a11da6db9f098766752f67d72","./assets/bert-CQWhAATE.js":"145cd340e32fbacd117a973a48a0c43ce1d291642bfd73ff45643ab34289e28d","./assets/bert-brust-C4Qfgtms.webp":"4f1f7f2895135b1884a2adcaedbe599df0538c86475ccf4a2cf5c2333afccb8f","./assets/bert-kopf-3NnC34q7.webp":"dd62d50ff1fad6e8356b0380e47eaa1b326af8b1d50e3a497b9e479844d54863","./assets/beton-DVJXPqtp.webp":"9fb7da5018fefc840561bee7be02a703a45675c594ad0f0c9400d9ca0c7cd91b","./assets/beton-klein-Dd1EnLHl.webp":"a507d230462afc4fe2adf68165081432356528f4f53cde73076f4d04d7fb377c","./assets/beton-weich-DHyUCCJw.webp":"1097d2f4bc046f8d2679858eb7a07dc5e20e60557c48accce74cc5072f67ef6c","./assets/brandung-DtcwkUbY.webp":"99a3e2ba53a182bf1353d8285e55f6246f71025a7e07c9fac54a320873696ee9","./assets/brandung-klein-DzPDsZyt.webp":"b2c04a51a47055da801728d701192384fef6dcb7186ffd3f90d07dc3d58463f2","./assets/brandung-weich-lXr11bik.webp":"caca19f8259f043087fbe33b8e37036288ff78b1446a2622f334b7a25a6fe543","./assets/daten-5tpCkejY.js":"657a7f0ebf59ea7d7b12c1b4a4c2c4a5253a8583131925708b989d5c46518dfa","./assets/duene-Ctd5fQ_r.webp":"b93881ccd7eac3144de8646f7dcf6a94287ebcfed3598cda13dc32bec13566b8","./assets/duene-klein-BLOli-g0.webp":"df9caf8211e06099297b54d696d789bed55aa8dd223be995611a5b048e3b953f","./assets/duene-weich-p7TGiNWz.webp":"cc23ebf70b3a970d2e876fcf5f1c8cb09397892674906143bb2cec2a2e4a4630","./assets/erinnerung-C08c4P__.js":"80738ab18040790c39914af76a9603c4c078ec7390995c48089bf75756b5db0d","./assets/essen-DiW5Z6RY.js":"b6e3c4b3c0cc85e2e606d7e9c36d57c75aa138e0297b439c950c645071a2eef9","./assets/firn-VkLIpdgE.webp":"e3938226ede21864a5a9c860850c51a4615a8ae5af6eb81cf4bf85254bf8a9b2","./assets/firn-klein-DbQcRH2r.webp":"19276882ee839cfa99345d56cb34707ff0a04a621425a0e123b8b8c725b5132a","./assets/firn-weich-BJhlCARu.webp":"e234465e7c2ebcad650da029278a35ba9205378300f900e04125c0d131778ebb","./assets/fit-parser-B0vR02pT.js":"22f79b6c7993159920f23c4d1acf464a964e5584644ea5ca5641f8f671430264","./assets/freunde-COplqGqe.js":"fb19e6f9bf08b762c57d1860b6ef265f189e046529263d90924836611e7c04ae","./assets/gemeinsam-CDJHplwv.css":"eeec0c81dc6942ac1c6ca8425261a42a1950d4f1dde3838703d93ada7b49e319","./assets/gemeinsam-DAT8nnNn.js":"059f18122505a0b667b0c058c62dea78024b033993de33ca4c73dc399ce0b748","./assets/gipfel-VfLibNjp.webp":"836c2db6476cf88737d7d557253fa23015da9133da1a6f739268a7e695baa508","./assets/gipfel-klein-fe9whSwC.webp":"d1b371cd27a9619ad05d424802f35eb904bd29ec30346bdf8deedde7e561197f","./assets/gipfel-weich-BvOIbkgj.webp":"23104c69eb81f0405c3a8359f663e35be8f18b92bd8df87307f14764acbe87f8","./assets/hellbeton-BRPuVc10.webp":"69321d25697d19ec2c95a259ae2bbdf375b402b2ef8b03eb8bc83549380e8853","./assets/hellbeton-klein-CYmXdkpK.webp":"15ccca4ee9da31531d833002ef4626478cf285cb60ab2f6d9f733d504be44282","./assets/hellbeton-weich-1spqmvDf.webp":"c620a08323508cccdb3726b9d24fdb121837fd2526b49269e6148d5e3279c6e6","./assets/hilfen-Bo7Qf6Mg.js":"e4da34a860559e217ae638a27d72f346478651321bc6be8df82f980e102f54a2","./assets/index-Iu0aydZL.css":"63a568dedcf668349b3182b7ce42eff6b4048c2eead46c112d248bc37fa2c2ba","./assets/index-hjRVIcz3.js":"b4e9e8f91db8c8e8cc70320cfb9cfd82fefc4036288f97a7d3d56966891c3eaa","./assets/koerper-BWPjOSDf.css":"65e4c7c2c60ab21109c233298c4f4c80541239cb931c3743479a1370d790e3b8","./assets/koerper-CSjTXjxt.js":"8d3575a0acde8d2fbba9b2a39cccd05ec64e1e3a24cf5727af27406070bc65e0","./assets/koerper.module-yyDgPmQB.js":"fece966d7743af44d3533d0da42a6a4dbe146f277aac104dafde77cbdd46616e","./assets/korn-C6yZuI7S.png":"329e96a528b97ab8c56ee25c846587c4132487e19267a43f4c310534baf9a147","./assets/laden-P3EUnW5d.js":"27966b3b7fc0a147587dd2ae422c00e5d939ae4b44b3671d94a22982940eaf3d","./assets/lesen-jvq7z9Zs.js":"8a9b5b448f4e9d5a8808398874368731fd1c5f5d1450312a3cb6d387958d6ce1","./assets/mehr-BR9j6_NX.js":"175e78333075d68be711aad68d1b25eeb0a43e0465b9dc51e73e08dcff12bbb1","./assets/merken-BRfoTVMG.js":"8ba9eb2cc3e405147f357db6062324168f0e04b2f915e0f34b62b5e8d958cc57","./assets/morgenlicht-Bm7zSFvs.webp":"c430c7b620cde435979baa88606ad9a37a6717a7a801e559d556819381af462b","./assets/morgenlicht-klein-Cz_9g8bV.webp":"0b0419ceafc4680eca03314006385cf43ebfab4cd2b9ed5d5c142cede550078a","./assets/morgenlicht-weich-B8cGHLTB.webp":"4278fe6d7bcc2b70162512fdd97ca9e691fac8d878eedd493e872b80895e92a4","./assets/nebelhang-Bh8PD9X6.webp":"126d44730b9a63e3a9a51361152d2c9581b0ad9b2c6c1b1b1f385fcd18532d05","./assets/nebelhang-klein-DObdnDVn.webp":"85c6409056b64853d49a43d635543edfe461072c3affaf93fb38dbb75c57ab90","./assets/nebelhang-weich-DYV-ygNE.webp":"288f9a4510de0383dcde9a29fd5d819813640e5931ea69c26a83a2073f31c871","./assets/nebelmorgen-DAFMS0xT.webp":"a50969c9f045894d9667bc6e2e267a92943d5685eb1177630abd2ad512bb8f66","./assets/nebelmorgen-klein-Dz5-9ryB.webp":"9cdf8d21db44f8aded1771649d9ac4a9d3ac411d01cc3efc58366177177bae00","./assets/nebelmorgen-weich-Cgmnhgb9.webp":"078d49d0a5d2a2cebeb389d4eec8085b43760f14803277722a83f751d725366a","./assets/nebelwald-aaYH8GOV.webp":"3f524743ba48044e997e6ce5c0dd477bc450f1497f3547974d9045c1e299f6ab","./assets/nebelwald-klein-BkeEp1Ef.webp":"48ad159a5d341a0aa8d210db22bced0877f50ec56737e293edafd35d4e4a4fc3","./assets/nebelwald-weich-Dbcs4kJ3.webp":"4c5e3bee8e6b96c4c302f57b68d71bd0fc9ecd1e8a54fa9c13fc01cbe10f9fdf","./assets/plan-B0rc3kzZ.css":"90a8701b99b59c2a4ce2c20f5d186f9e66a6ee44b554140285a39b532b1daeec","./assets/plan-C592w1eZ.css":"2908a893badf65a8178f13179bfd2beaee233ae79c23e04a4c4fe57da080f807","./assets/plan-N1jSfCvw.js":"5f3e5270e3f21082cd3f478d4c0bcc65db23b2581727be6d3d80ebffecbe63b1","./assets/plan.module-CfUWZwxG.js":"6cffb5abbe118f5355329eb81ac0c22ffed0db635bd86b391bf3e40e56f66e7c","./assets/reader-3AoHesbB.js":"b4b96fcbf488f444cba698be3eddc6dee0be5180e839998a379fbe7e5705b88a","./assets/regen-bNWcWzhA.webp":"9930215a02c9fa233f6bf82ee6e9d451cc24dc7191c582b8fe49321f53c75af2","./assets/regen-klein-BbR9GV3Q.webp":"482e1d878ce4ada4550a74d86ebd10bf5612a81e0ac86b430ed6ff36f5d4047c","./assets/regen-weich-CmyoGGF8.webp":"43454020f0c2b3c81718336594005f9e647e086a67ed7797eebd2ee3a1f0ae98","./assets/reihenfolge-DW_5pDm3.js":"b92605ad987a34442dfc1ab01cb01c0fc1a97310724f1b12382c521e4ffeec37","./assets/reihenfolge-lY6l0n4Q.css":"a3bf233a8ccdf3b3a509c551a4c7dcd85a76f524666f054e347f90cd51ddfb6e","./assets/rolldown-runtime-BLXQ4ufn.js":"a48dc314a578fa826f7bf2a99d74dd7a1459021e1a723eaf44bf290ec0e676d6","./assets/schiefer-B1DNsK_W.webp":"492c582853db9706c74770737335592bfd71e106ce97df13f7b3ab07564d94e6","./assets/schiefer-klein-efZ1oPHD.webp":"bac1101ef8489c94ed69b1c6b933771c284a50540231f1eaa32c8e2b0f9221dd","./assets/schiefer-weich-8oeT2TDw.webp":"1f8543f77c5a6e5529686ea1c8c3cb640300ceadca86490fb12028b7cae75ef9","./assets/schritt-CeEq3rpY.css":"b3f93e6404cdfd8b398a2b184bdff4a6bbc43edef81fa109b52a04ff6fb784db","./assets/schritt-qKAbLdFx.js":"63a2c29f74824987b8938b06a4dfdd5dc2168b4f117f3ee9fa4ce0f02d38cd35","./assets/stahl-DzRMW0yL.webp":"9eaf33cc73476736301b3832a68a5759730f35ca40d14870fd08a31ddb04f46d","./assets/stahl-klein-BHWHvO_9.webp":"8a8f272c31fabcf45ca71b0e5d1b6a6c094bf47d8efd9d473565104c978c31ee","./assets/stahl-weich-BTy0nC9z.webp":"8fbb76f3f64a94de04e2d31419b1946b5d1b145444b2ac54c6df9ffe24a22c13","./assets/start-aTpvx4cz.js":"a0bd923f521589382b7dad730d8c43cb4cabce4d1c34284e6052abbbcfaeee69","./assets/suche-CbdmMXkQ.js":"fb119b518f62b99fd585583248dd8bdc60c3190f23681fbb4a80765950dd755b","./assets/suche-KpIROa7g.js":"8982094c60ea1764d2f0cdd041d828dee1c15462a3b8d942721e29ef67500fc4","./assets/training-yYi8QKC0.js":"2ee0ff47d279a53f1e48a5db9935ce0b377cfa12c42db1975786ce53738e4d51","./assets/uhr-CrgUV30W.js":"1fb4074f7483617e7c8cd399dfe802c8b942676cdff452b76e8127c553729931","./assets/useHeute-CGr0Xe7E.js":"e162bc66b2322c3a9962b90175b532fee658ff69f63cdd7dcee635d3dd2a7e8e","./assets/verlauf-BjqrIEf3.css":"52e00a851acb639cbfc204d9303172cdc15c1c6cc3bcc3d4ef0164490269edb8","./assets/verlauf-DzJtdOwH.js":"7f79527b832ed46481bc6af24c46cbc2426426fba311a188e6f6fea94bb2f171","./assets/weisssand-DmxFKHr7.webp":"b626cce169e8e737705e651d15d37b7ce594f73d7378ce2d9cdb5c46bc7ef2cc","./assets/weisssand-klein-DcWhmMwM.webp":"2f550bfb11a0c2e30b3cfea8ad07c24593b9f33dd82e35ec35f24911dc2fe40d","./assets/weisssand-weich-BukQgyhk.webp":"25db4aaaa75a025e25c7a48cca7a9a8582e9bb1985296172ad9d896e7978ff1b","./assets/ziel-Cu0y60-O.js":"806e167fe6c8362b345157cb0730e5234ab0a0a19907d85ff81e84d523f468f2","./assets/zxing_reader-xXr49bmf.wasm":"98354cd653ca45dd875673c34ab4b0e995672f3eda758d6ab79a1ed8b77811f1","./datenschutz.html":"8dc3afa4d43f5ecbef0adecd95975ddc2899c8ee56bb5671ed76a4fba53d1a02","./index.html":"b852b5a243378a192b2f696a6cd4efb3892f35fe4defa7fba4b5228a3b1dfaec","./lizenzen.txt":"17b45bca4e1c112825d7fe7b374df3cdc4b57a40dfa29460e01f7d644714a664","./symbole/apple-touch-icon.png":"300761e26d320c63f0d462623f75bf1d03a552f828f1a3026066e0d828d8ba21","./symbole/favicon.png":"93e4ebbd5d65377b30825fdd2205d03b8c25a438f08224eabf6746366a7ab638","./symbole/symbol-192.png":"7284333e676e5cf2d324417a5847cb8a9c308f62b86e074b70701c105282d12d","./symbole/symbol-512.png":"e6edcb76a3869cf45547c205dd617035245e95af3d0a791c8c5d2360b4ed83aa","./symbole/symbol-maskierbar-512.png":"9209fd4546d6c5f83f23530f13289db0852ce0d6bf2418241451f9be70a92eae"};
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
