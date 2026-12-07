(() => {
  'use strict';
  const $ = (selector, root) => (root || document).querySelector(selector);
  const esc = value => String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  let cameraScanner = null;
  let recognized = {};
  let sourceInfo = {};

  function status(message) {
    const node = $('#beanImportStatus');
    if (node) node.textContent = message;
  }
  async function stopCamera() {
    const scanner = cameraScanner;
    cameraScanner = null;
    if (scanner) {
      try { if (scanner.isScanning) await scanner.stop(); } catch (error) {}
      try { scanner.clear(); } catch (error) {}
    }
    const reader = $('#beanImportReader');
    if (reader) { reader.innerHTML = ''; reader.style.display = 'none'; }
  }
  function closeDialog() {
    stopCamera();
    $('#beanImportDialog')?.remove();
  }
  function openDialog() {
    closeDialog();
    const modal = document.createElement('div');
    modal.id = 'beanImportDialog';
    modal.style.cssText = 'position:fixed;inset:0;z-index:10020;background:rgba(0,0,0,.62);display:flex;align-items:flex-start;justify-content:center;padding:12px;overflow:auto';
    modal.innerHTML =
      '<section style="background:var(--card,#fff);color:var(--fg,#222);border:1px solid var(--bd,#ccc);border-radius:14px;padding:16px;width:min(680px,100%);margin:auto;max-height:calc(100vh - 24px);overflow:auto">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px"><h2 style="margin:0">Bohnen importieren</h2><button type="button" data-bi-close>Schließen</button></div>' +
      '<p class="m">Barcode, QR-Code, Webseite oder Verpackungsfoto verwenden. Erkannte Angaben werden nur vorbereitet und erst nach deiner Kontrolle in das Bohnenformular übernommen.</p>' +
      '<div class="c"><b>1. Barcode oder QR-Code</b>' +
      '<label>Barcode (EAN/GTIN)<input id="beanImportBarcode" inputmode="numeric" autocomplete="off" placeholder="Barcode-Ziffern eingeben"></label>' +
      '<div class="row"><button type="button" id="beanImportBarcodeLookup" class="p">Produktdaten suchen</button><button type="button" id="beanImportScan">Kamera-Scan starten</button></div>' +
      '<div id="beanImportReader" style="display:none;width:100%;max-width:520px;margin:12px auto;overflow:hidden;border-radius:8px"></div>' +
      '<label>QR-Code-Inhalt oder QR-Webadresse<input id="beanImportQr" autocomplete="off" placeholder="QR-Code mit der Kamera-App lesen und Inhalt hier einfügen"></label>' +
      '<div class="m">Wenn der integrierte Kamera-Scan auf dem Gerät nicht unterstützt wird, kannst du den QR-Code mit der Kamera-App des iPhone/iPad lesen und den angezeigten Inhalt hier einfügen.</div></div>' +
      '<div class="c"><b>2. Webseite oder kopierter Webseitentext</b>' +
      '<label>Produkt-Webseite<input id="beanImportUrl" type="url" inputmode="url" placeholder="https://..."></label>' +
      '<div class="row"><button type="button" id="beanImportFetch">Webseite auslesen</button></div>' +
      '<label>Alternativ: Text von der Webseite hier einfügen<textarea id="beanImportPastedText" rows="4" placeholder="Produktbeschreibung kopieren und hier einfügen"></textarea></label>' +
      '</div>' +
      '<div class="c"><b>3. Verpackungsfoto oder Screenshot</b>' +
      '<label>Ein oder mehrere Bilder auswählen<input id="beanImportImages" type="file" accept="image/*" capture="environment" multiple></label>' +
      '<div class="m">Die Texterkennung läuft im Browser. Das Foto wird nicht an einen KI-Dienst oder OCR-Server übertragen. Beim ersten Einsatz wird die OCR-Programmbibliothek samt Sprachdaten aus dem Internet geladen.</div>' +
      '<button type="button" id="beanImportOcr">Texte aus Bildern erkennen</button></div>' +
      '<div class="c"><b>Erkannter bzw. eingefügter Text</b><textarea id="beanImportText" rows="7" placeholder="Hier erscheinen erkannte Texte. Du kannst sie auch direkt bearbeiten oder einfügen."></textarea>' +
      '<div class="row"><button type="button" id="beanImportAnalyze" class="p">Angaben erkennen</button></div><div id="beanImportStatus" class="m" aria-live="polite"></div></div>' +
      '<div id="beanImportPreview" class="c" hidden></div>' +
      '<div class="row" style="justify-content:flex-end"><button type="button" data-bi-close>Abbrechen</button><button type="button" id="beanImportApply" class="p" disabled>In Bohnenformular übernehmen</button></div>' +
      '</section>';
    document.body.appendChild(modal);
    $('#beanImportText', modal).addEventListener('input', () => { recognized = {}; $('#beanImportApply', modal).disabled = true; });
  }

  function loadScript(url) {
    return new Promise((resolve, reject) => {
      if (window.Tesseract) return resolve(window.Tesseract);
      const existing = document.querySelector('script[data-bean-ocr]');
      if (existing) {
        existing.addEventListener('load', () => resolve(window.Tesseract), {once:true});
        existing.addEventListener('error', reject, {once:true});
        return;
      }
      const script = document.createElement('script');
      script.src = url;
      script.async = true;
      script.dataset.beanOcr = '1';
      script.onload = () => window.Tesseract ? resolve(window.Tesseract) : reject(new Error('OCR-Bibliothek konnte nicht initialisiert werden.'));
      script.onerror = () => reject(new Error('OCR-Bibliothek konnte nicht geladen werden.'));
      document.head.appendChild(script);
    });
  }

  function normalizeText(text) {
    return String(text || '').replace(/\u00a0/g, ' ').replace(/[ \t]+/g, ' ').replace(/\r/g, '\n');
  }
  function capture(text, patterns) {
    for (const pattern of patterns) {
      const match = text.match(pattern);
      if (match && match[1]) return match[1].trim().replace(/[.,;:]+$/, '');
    }
    return '';
  }
  function parseBeanText(raw) {
    const text = normalizeText(raw);
    const result = {};
    const lines = text.split(/\n+/).map(line => line.trim()).filter(Boolean);
    const title = capture(text, [
      /(?:Produktname|Kaffee|Coffee|Name|Sorte)\s*[:\-]\s*([^\n]{2,100})/i
    ]);
    if (title) result.name = title;
    else if (lines.length && lines[0].length <= 100 && !/\b(100\s*%|arabica|robusta|röstung|roast|herkunft|origin)\b/i.test(lines[0])) result.name = lines[0];

    const roaster = capture(text, [/(?:Röster|Rösterei|Hersteller|Marke|Roasted by|Roaster|Brand)\s*[:\-]\s*([^\n]{2,100})/i]);
    if (roaster) result.roaster = roaster;

    let arabica = capture(text, [/(?:Arabica(?:[- ]Anteil)?|Arabica content)\s*[:\-]?\s*(\d{1,3}(?:[.,]\d+)?)\s*%/i, /(\d{1,3}(?:[.,]\d+)?)\s*%\s*Arabica\b/i]);
    let robusta = capture(text, [/(?:Robusta(?:[- ]Anteil)?|Robusta content)\s*[:\-]?\s*(\d{1,3}(?:[.,]\d+)?)\s*%/i, /(\d{1,3}(?:[.,]\d+)?)\s*%\s*Robusta\b/i]);
    if (arabica && Number(arabica.replace(',','.')) <= 100) result.ara = arabica.replace(',','.');
    if (robusta && Number(robusta.replace(',','.')) <= 100) result.rob = robusta.replace(',','.');

    const roast = capture(text, [/(?:Röstgrad|Röstung|Roast level|Roasting)\s*[:\-]\s*(hell|mittel|dunkel|light|medium|dark)/i]);
    if (roast) {
      const value = roast.toLowerCase();
      result.roast = /hell|light/.test(value) ? 'Hell' : /mittel|medium/.test(value) ? 'Mittel' : 'Dunkel';
    }
    const country = capture(text, [/(?:Ursprungsland|Herkunft(?:sland)?|Origin|Country)\s*[:\-]\s*([^\n,;]{2,70})/i]);
    if (country) result.country = country;
    const region = capture(text, [/(?:Region|Anbaugebiet|Growing region|Region of origin)\s*[:\-]\s*([^\n;]{2,100})/i]);
    if (region) result.region = region;
    const farm = capture(text, [/(?:Farm|Finca|Produzent|Producer|Kooperative|Cooperative)\s*[:\-]\s*([^\n;]{2,100})/i]);
    if (farm) result.farm = farm;
    const variety = capture(text, [/(?:Varietät|Varietät(?:en)?|Variety|Cultivar)\s*[:\-]\s*([^\n;]{2,100})/i]);
    if (variety) result.variety = variety;
    const processing = capture(text, [/(?:Aufbereitung|Processing|Process)\s*[:\-]\s*([^\n;]{2,100})/i]);
    if (processing) result.processing = processing;
    const roastDate = capture(text, [/(?:Röstdatum|Roast date)\s*[:\-]\s*(\d{4}-\d{2}-\d{2}|\d{1,2}[./-]\d{1,2}[./-]\d{2,4})/i]);
    if (roastDate) {
      const iso = roastDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      const de = roastDate.match(/^(\d{1,2})[./-](\d{1,2})[./-](\d{2,4})$/);
      if (iso) result.roastDate = roastDate;
      else if (de) result.roastDate = de[3].length === 2 ? '20' + de[3] + '-' + de[2].padStart(2,'0') + '-' + de[1].padStart(2,'0') : de[3] + '-' + de[2].padStart(2,'0') + '-' + de[1].padStart(2,'0');
    }
    return result;
  }

  function renderPreview() {
    const box = $('#beanImportPreview');
    const apply = $('#beanImportApply');
    if (!box || !apply) return;
    const labels = {name:'Name/Sorte',roaster:'Röster',ara:'Arabica-Anteil',rob:'Robusta-Anteil',roast:'Röstgrad',country:'Ursprungsland',region:'Region/Anbaugebiet',farm:'Farm/Produzent',variety:'Varietät',processing:'Aufbereitung',roastDate:'Röstdatum'};
    const keys = Object.keys(recognized);
    box.hidden = false;
    box.innerHTML = '<b>Erkannte Angaben – bitte vor dem Speichern kontrollieren</b>' +
      (keys.length ? keys.map(key => '<div class="record-view-row"><b>' + esc(labels[key] || key) + '</b><span>' + esc(recognized[key]) + '</span></div>').join('') :
      '<div class="m">Es wurden noch keine eindeutig zuordenbaren Bohnenangaben erkannt. Du kannst den Text ergänzen oder die Bohne manuell erfassen.</div>') +
      '<div class="m">Die Erkennung ist eine Lesehilfe. Werte werden nicht automatisch ergänzt oder geraten.</div>';
    apply.disabled = !keys.length;
  }

  async function lookupBarcode() {
    const code = ($('#beanImportBarcode')?.value || '').replace(/\D/g, '');
    if (!/^(8|12|13|14)$/.test(String(code.length)) || !code) {
      status('Bitte einen gültigen Barcode mit 8, 12, 13 oder 14 Ziffern eingeben.');
      return;
    }
    status('Suche Produktdaten zum Barcode …');
    try {
      const response = await fetch('https://world.openfoodfacts.org/api/v2/product/' + encodeURIComponent(code) + '.json?fields=product_name,brands,origins,labels,ingredients_text,quantity,categories');
      if (!response.ok) throw new Error('Produktdatenquelle antwortet nicht.');
      const data = await response.json();
      if (data.status !== 1 || !data.product) {
        status('Zu diesem Barcode wurden keine Produktdaten gefunden. QR-Code, Webseite oder Verpackungsfoto verwenden.');
        return;
      }
      const p = data.product;
      const text = [
        p.product_name || '', p.brands ? 'Röster: ' + p.brands : '',
        p.origins ? 'Herkunft: ' + p.origins : '', p.labels || '',
        p.ingredients_text || '', p.categories || '', p.quantity || ''
      ].filter(Boolean).join('\n');
      $('#beanImportText').value = text;
      sourceInfo = {type:'Barcode',reference:code};
      status('Produktdatensatz gefunden. Angaben werden jetzt den Bohnenfeldern zugeordnet.');
      analyzeText();
    } catch (error) {
      status('Die Barcode-Suche war nicht möglich: ' + error.message + '. Du kannst die Ziffern trotzdem als Suchhinweis verwenden oder andere Importwege nutzen.');
    }
  }

  function analyzeText() {
    recognized = parseBeanText($('#beanImportText')?.value || '');
    renderPreview();
    status(Object.keys(recognized).length ? Object.keys(recognized).length + ' Angaben erkannt. Bitte die Zuordnung prüfen.' : 'Keine sicher zuordenbaren Bohnenfelder erkannt. Bitte Text ergänzen oder manuell erfassen.');
  }

  async function fetchWebsite() {
    const url = ($('#beanImportUrl')?.value || '').trim();
    if (!/^https?:\/\//i.test(url)) {
      status('Bitte eine vollständige Webadresse mit https:// eingeben.');
      return;
    }
    sourceInfo = {type:'Webseite',reference:url};
    status('Versuche, die Produktseite direkt auszulesen …');
    try {
      const response = await fetch(url, {method:'GET',mode:'cors'});
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const html = await response.text();
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const title = doc.querySelector('meta[property="og:title"]')?.content || doc.title || '';
      const description = doc.querySelector('meta[name="description"]')?.content || doc.querySelector('meta[property="og:description"]')?.content || '';
      const bodyText = (doc.body?.innerText || doc.body?.textContent || '').slice(0, 30000);
      $('#beanImportText').value = [title, description, bodyText].filter(Boolean).join('\n');
      analyzeText();
      status('Webseite wurde ausgelesen. Bitte die erkannten Angaben kontrollieren.');
    } catch (error) {
      status('Die Webseite lässt sich aus Baristiq nicht direkt auslesen (häufig durch Browser-Sicherheitsregeln/CORS). Bitte einen Screenshot erstellen oder den Produkttext kopieren und unten einfügen.');
    }
  }

  async function runOcr() {
    const files = Array.from($('#beanImportImages')?.files || []);
    if (!files.length) {
      status('Bitte zuerst einen oder mehrere Screenshots bzw. Verpackungsfotos auswählen.');
      return;
    }
    status('Lade die lokale OCR-Bibliothek. Das Bild selbst wird nicht hochgeladen …');
    try {
      const Tesseract = await loadScript('https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js');
      let combined = '';
      for (let i = 0; i < files.length; i++) {
        status('Lese Bild ' + (i + 1) + ' von ' + files.length + ' lokal im Browser aus …');
        const result = await Tesseract.recognize(files[i], 'deu+eng', {
          logger: message => {
            if (message.status === 'recognizing text' && message.progress) status('Texterkennung: Bild ' + (i + 1) + ' von ' + files.length + ' · ' + Math.round(message.progress * 100) + ' %');
          }
        });
        combined += (combined ? '\n\n' : '') + (result.data?.text || '');
      }
      $('#beanImportText').value = combined;
      sourceInfo = {type:'Foto/Screenshot',reference:files.map(file => file.name).join(', ')};
      analyzeText();
      status('Texterkennung abgeschlossen. Bitte die erkannten Angaben kontrollieren.');
    } catch (error) {
      status('Texterkennung konnte nicht gestartet werden: ' + error.message + '. Prüfe die Internetverbindung und versuche es erneut.');
    }
  }

  async function startCameraScan() {
    if (!navigator.mediaDevices?.getUserMedia) {
      status('Der Browser stellt keinen Kamerazugriff bereit. Bitte Baristiq über die sichere HTTPS-Adresse öffnen und die Kamera-Berechtigung prüfen.');
      return;
    }
    try {
      await stopCamera();
      const reader = $('#beanImportReader');
      if (!reader) throw new Error('Der Kamera-Bereich wurde nicht gefunden.');
      reader.style.display = 'block';
      status('Kamera-Scanner wird geladen …');
      let Html5Qrcode = window.Html5Qrcode;
      if (!Html5Qrcode) {
        await new Promise((resolve, reject) => {
          const existing = document.querySelector('script[data-bean-camera]');
          if (existing) {
            existing.addEventListener('load', resolve, {once:true});
            existing.addEventListener('error', () => reject(new Error('Kamera-Bibliothek konnte nicht geladen werden.')), {once:true});
            return;
          }
          const script = document.createElement('script');
          script.src = 'https://unpkg.com/html5-qrcode@2.3.8/html5-qrcode.min.js';
          script.async = true;
          script.dataset.beanCamera = '1';
          script.onload = resolve;
          script.onerror = () => reject(new Error('Kamera-Bibliothek konnte nicht geladen werden.'));
          document.head.appendChild(script);
        });
        Html5Qrcode = window.Html5Qrcode;
      }
      if (!Html5Qrcode) throw new Error('Kamera-Scanner konnte nicht initialisiert werden.');
      const formats = window.Html5QrcodeSupportedFormats || {};
      const supportedFormats = [
        formats.QR_CODE, formats.EAN_13, formats.EAN_8,
        formats.UPC_A, formats.UPC_E, formats.CODE_128
      ].filter(value => value !== undefined);
      const scanner = new Html5Qrcode('beanImportReader', {
        verbose:false,
        formatsToSupport:supportedFormats.length ? supportedFormats : undefined,
        useBarCodeDetectorIfSupported:false
      });
      cameraScanner = scanner;
      status('Bitte den Kamerazugriff erlauben. Danach den QR-Code oder Barcode in den Rahmen halten …');
      await scanner.start(
        {facingMode:'environment'},
        {fps:10, qrbox:{width:260,height:170}, aspectRatio:1.777},
        decodedText => {
          if (cameraScanner !== scanner) return;
          const value = String(decodedText || '').trim();
          void stopCamera();
          if (/^\d{8,14}$/.test(value)) {
            $('#beanImportBarcode').value = value;
            sourceInfo = {type:'Barcode',reference:value};
            status('Barcode erkannt: ' + value + '. Starte die Produktsuche.');
            lookupBarcode();
          } else {
            $('#beanImportQr').value = value;
            if (/^https?:\/\//i.test(value)) $('#beanImportUrl').value = value;
            sourceInfo = {type:'QR-Code',reference:value};
            status('QR-Code erkannt. Inhalt wurde übernommen.');
          }
        },
        () => {}
      );
      status('Kamera aktiv. Code in den Rahmen halten …');
    } catch (error) {
      await stopCamera();
      status('Kamera konnte nicht gestartet werden: ' + (error?.message || 'Bitte Kamerazugriff erlauben und die HTTPS-Adresse verwenden.') + ' Du kannst den Barcode auch manuell eingeben oder den QR-Inhalt einfügen.');
    }
  }

  function applyToBeanForm() {
    if (!Object.keys(recognized).length) return;
    const values = Object.assign({}, recognized);
    const meta = {source:sourceInfo.type || 'Manuelle Texterfassung',reference:sourceInfo.reference || '',importedAt:new Date().toISOString()};
    closeDialog();
    if (typeof entForm !== 'function') {
      status('Das Bohnenformular konnte nicht geöffnet werden.');
      return;
    }
    entForm('beans');
    const form = $('#ef');
    if (!form) return;
    Object.keys(values).forEach(key => {
      const field = form.elements[key];
      if (field && values[key] !== '') field.value = values[key];
    });
    const hidden = document.createElement('input');
    hidden.type = 'hidden';
    hidden.name = 'importMeta';
    hidden.value = JSON.stringify(meta);
    form.appendChild(hidden);
    const note = form.elements.note;
    if (note && !note.value) note.value = 'Importquelle: ' + meta.source + (meta.reference ? ' · ' + meta.reference : '') + '. Bitte Angaben anhand der Originalquelle prüfen.';
    const heading = document.createElement('div');
    heading.className = 'm';
    heading.textContent = 'Importvorschlag aus ' + meta.source + '. Bitte alle übernommenen Werte kontrollieren und fehlende Angaben ergänzen.';
    form.insertBefore(heading, form.querySelector('.row'));
  }

  document.addEventListener('click', event => {
    const target = event.target;
    if (target.closest('[data-a="bean-import-open"]')) { openDialog(); return; }
    if (target.closest('[data-bi-close]')) { closeDialog(); return; }
    if (target.id === 'beanImportBarcodeLookup') { lookupBarcode(); return; }
    if (target.id === 'beanImportScan') { startCameraScan(); return; }
    if (target.id === 'beanImportFetch') { fetchWebsite(); return; }
    if (target.id === 'beanImportOcr') { runOcr(); return; }
    if (target.id === 'beanImportAnalyze') { analyzeText(); return; }
    if (target.id === 'beanImportApply') { applyToBeanForm(); return; }
  });
  document.addEventListener('change', event => {
    if (event.target.id === 'beanImportQr') {
      const value = event.target.value.trim();
      if (/^https?:\/\//i.test(value)) $('#beanImportUrl').value = value;
      sourceInfo = {type:'QR-Code',reference:value};
      if (value && !$('#beanImportText').value) $('#beanImportText').value = value;
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && $('#beanImportDialog')) closeDialog();
  });
})();