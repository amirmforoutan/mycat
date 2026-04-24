import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

const catalogs = [
  { catalogId: 50985, packId: 554, name: 'Iran Catalog' },
  { catalogId: 70131, packId: 2533, name: 'Pack Standard KitchenDraw 10' },
  { catalogId: 50979, packId: 548, name: 'Bosch Catalog' },
  { catalogId: 50983, packId: 2214, name: 'Elica Catalog' },
  { catalogId: 51072, packId: 2212, name: 'Interior Decoration' },
  { catalogId: 50147, packId: 2282, name: 'Classic Kitchen Objects 2021' },
  { catalogId: 50250, packId: 2283, name: 'Oro Classic Kitchen 2021' },
  { catalogId: 50313, packId: 2286, name: 'Venezia NeoClassic Kitchen 2021' },
  { catalogId: 50386, packId: 2290, name: 'Alu Profile Kitchen 2021' },
  { catalogId: 50646, packId: 2287, name: 'Farm Classic Kitchen 2021' },
  { catalogId: 50824, packId: 2295, name: 'Elegant Classic Kitchen 2021' },
  { catalogId: 50966, packId: 2302, name: 'Enzo NeoClassic Kitchen 2021' },
  { catalogId: 64327, packId: 2532, name: 'Striped Kitchen' },
  { catalogId: 70064, packId: 2610, name: 'FRANKE Appliances' },
  { catalogId: 70061, packId: 2609, name: 'FRANKE Sink & Taps' },
  { catalogId: 70059, packId: 2608, name: 'SIEMENS Appliances' },
  { catalogId: 70055, packId: 2607, name: 'GAGGENAU Electrodomesticos' },
  { catalogId: 69981, packId: 2605, name: 'ELECTROLUX Appliances' },
  { catalogId: 69967, packId: 2601, name: 'SMEG Appliances' },
  { catalogId: 70051, packId: 2604, name: 'TEKA Appliances' },
  { catalogId: 70145, packId: 2618, name: 'BLANCO Sinks & Taps' },
  { catalogId: 70147, packId: 2619, name: 'CANSIO Tables and Chairs' },
  { catalogId: 70150, packId: 2620, name: 'GENERIC Tables and Chairs' },
  { catalogId: 70156, packId: 2621, name: 'MIELE Appliances' },
  { catalogId: 70159, packId: 2622, name: 'GENERIC Sofa and Chairs' },
  { catalogId: 70168, packId: 2623, name: 'Appliances 1.0' },
  { catalogId: 70170, packId: 2624, name: 'Decoration HOGAR 3.0' },
  { catalogId: 70177, packId: 2625, name: 'Decoration COCINA 2' },
  { catalogId: 70188, packId: 2626, name: 'FRANCO Furniture' },
  { catalogId: 70192, packId: 2627, name: 'EGGER GENERIC' },
  { catalogId: 70194, packId: 2628, name: 'BATHROOM GENERIC' },
  { catalogId: 70457, packId: 2631, name: 'Complete Construction 10' },
  { catalogId: 70569, packId: 2640, name: 'Glicerio Wardrobe and Bed' },
  { catalogId: 70573, packId: 2641, name: 'GRUPO SEYS Bathroom' },
  { catalogId: 70578, packId: 2642, name: 'GRUPO SEYS Bedroom' },
  { catalogId: 70575, packId: 2643, name: 'GRUPO SEYS Diningroom' },
  { catalogId: 70581, packId: 2644, name: 'BC3 Kitchen Cabinet' },
  { catalogId: 70583, packId: 2645, name: 'STOSA Kitchen classic' },
  { catalogId: 70598, packId: 2646, name: 'Hacker Kitchen' },
  { catalogId: 70604, packId: 2647, name: 'Ganovas Decoration' },
  { catalogId: 70609, packId: 2648, name: 'RIMOBEL TV unit' },
  { catalogId: 70611, packId: 2650, name: 'RIMOBEL Wardrobe' },
  { catalogId: 70648, packId: 2651, name: 'ROSAMOR TV unit' },
  { catalogId: 70650, packId: 2653, name: 'ROSAMOR Wardrobe and Bed' },
  { catalogId: 70656, packId: 2654, name: 'ALVIC Kitchen' },
  { catalogId: 70694, packId: 2655, name: 'Delta Kitchen' },
  { catalogId: 70699, packId: 2656, name: 'VERROCHIO Kitchen' },
  { catalogId: 70701, packId: 2657, name: 'VERROCHIO Wardrobe' },
  { catalogId: 70747, packId: 2658, name: 'SAPINESTONE Worktop' },
  { catalogId: 70753, packId: 2659, name: 'NEOLITH Worktop' },
  { catalogId: 70755, packId: 2660, name: 'COSENTINO Worktop' },
  { catalogId: 70757, packId: 2661, name: 'MARAZZI Worktop' },
  { catalogId: 70783, packId: 2662, name: 'COVERLAM Worktop' },
  { catalogId: 70790, packId: 2663, name: 'LEVANTINA Worktop' },
  { catalogId: 70793, packId: 2664, name: 'ASCALE Worktop' },
  { catalogId: 70795, packId: 2665, name: 'ABKSTONE Worktop' },
  { catalogId: 70827, packId: 2667, name: 'FOREST HD Kitchen' },
  { catalogId: 70833, packId: 2668, name: 'MAGAMA Kitchen' },
  { catalogId: 70835, packId: 2669, name: 'IMPULS Kitchen' },
  { catalogId: 70838, packId: 2670, name: 'ERGO Kitchen' },
  { catalogId: 70841, packId: 2671, name: 'LOGISIETE Kitchen' },
  { catalogId: 70844, packId: 2672, name: 'Orts Bed and Wardrobe' },
  { catalogId: 70853, packId: 2673, name: 'Orts Office' },
  { catalogId: 70856, packId: 2674, name: 'KAZZANO TV Unit' },
  { catalogId: 71569, packId: 2687, name: 'Garcia Sabate Wardrobe and bed' }
];

const catalogMap = Object.fromEntries(catalogs.map((item) => [item.catalogId, item.packId]));

function jsonError(res, message, status = 400, extra = {}) {
  return res.status(status).json({ ok: false, error: message, ...extra });
}

async function fetchWithRetry(url, init = {}, retries = 4, timeoutMs = 30000) {
  let lastError;
  for (let attempt = 1; attempt <= retries; attempt++) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetch(url, {
        ...init,
        signal: controller.signal,
        headers: {
          'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
          ...(init.headers || {})
        }
      });
      clearTimeout(timeout);
      if (response.ok) return response;
      lastError = new Error(`HTTP ${response.status}`);
    } catch (error) {
      clearTimeout(timeout);
      lastError = error;
    }
    if (attempt < retries) await new Promise((resolve) => setTimeout(resolve, 500 * 2 ** (attempt - 1)));
  }
  throw lastError instanceof Error ? lastError : new Error(String(lastError));
}

function decodeXml(value = '') {
  return String(value)
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function stripTags(value = '') {
  return String(value).replace(/<[^>]+>/g, '');
}

function parsePartnerRows(xml) {
  const rows = [];
  const rowRegex = /<row\b[^>]*\bid=["']?([^"'\s>]+)["']?[^>]*>([\s\S]*?)<\/row>/gi;
  let rowMatch;
  while ((rowMatch = rowRegex.exec(xml)) !== null) {
    const id = decodeXml(rowMatch[1]);
    const body = rowMatch[2];
    const cells = [];
    const cellRegex = /<cell\b[^>]*>([\s\S]*?)<\/cell>/gi;
    let cellMatch;
    while ((cellMatch = cellRegex.exec(body)) !== null) {
      cells.push(decodeXml(stripTags(cellMatch[1]).trim()));
    }
    rows.push({ id, cells });
  }
  return rows;
}


function rowKey(row) {
  return `${row.id}::${row.cells[0] || ''}`;
}

async function loadPartnerRows(packId, partnerId, partnerPassword) {
  const listUrl = new URL('http://www.kitchendraw.com/partnersCpackrequests_Load.asp');
  listUrl.searchParams.set('id', String(packId));
  listUrl.searchParams.set('partid', partnerId);
  listUrl.searchParams.set('password', partnerPassword);
  const listResponse = await fetchWithRetry(listUrl.toString(), {}, 4, 30000);
  const xml = await listResponse.text();
  return parsePartnerRows(xml);
}

async function loadPartnerRowsUntilChanged(packId, partnerId, partnerPassword, beforeKeys, maxChecks = 5) {
  let lastRows = [];
  for (let i = 0; i < maxChecks; i++) {
    lastRows = await loadPartnerRows(packId, partnerId, partnerPassword);
    const newRows = lastRows.filter((row) => !beforeKeys.has(rowKey(row)));
    if (newRows.length > 0) return { rows: lastRows, newRows };
    await new Promise((resolve) => setTimeout(resolve, 1000 * (i + 1)));
  }
  return { rows: lastRows, newRows: [] };
}

function formatDateYYYYMMDD(date = new Date()) {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${yyyy}/${mm}/${dd}`;
}

function normalizePacUrl(raw) {
  let url = String(raw).trim().replaceAll('\\\\', '/').replaceAll('\\', '/');
  url = url.replace(/^https?:\/+?/i, 'https://');
  if (url.startsWith('//')) url = `https:${url}`;
  if (url.startsWith('/')) url = `https://www.kitchendraw.com${url}`;
  return url;
}

function extractPacLink(html) {
  const patterns = [
    /href\s*=\s*["']([^"']+\.PAC)["']/i,
    /href\s*=\s*["'](.*?\.PAC).*?["']/is
  ];
  for (const pattern of patterns) {
    const match = html.match(pattern);
    if (match?.[1]) return normalizePacUrl(match[1]);
  }
  return null;
}

app.get('/api/catalog/list', (req, res) => {
  res.json({ ok: true, catalogs });
});

app.post('/api/catalog/request', async (req, res) => {
  try {
    const body = req.body || {};
    const userId = String(body.userId || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || body.userPassword || '').trim();
    const catalogId = body.catalogId ? Number(body.catalogId) : undefined;
    const directPackId = body.packId || body.packid;
    const packId = directPackId ? Number(directPackId) : catalogId ? catalogMap[catalogId] : undefined;
    const partnerId = String(body.partnerId || process.env.KD_PARTNER_ID || '36');
    const partnerPassword = String(body.partnerPassword || process.env.KD_PARTNER_PASSWORD || 'MSY638');

    if (!userId) return jsonError(res, 'userId is required.');
    if (!packId) return jsonError(res, 'Provide either packId directly or a valid catalogId from the catalog list.');

    // Reliable activation strategy:
    // 1) Read existing partner rows before creating the request.
    // 2) Submit the request for this userId + packId.
    // 3) Poll the partner list and activate the newly-created row.
    // 4) Only fall back to email matching when no new row appears.
    const rowsBefore = await loadPartnerRows(packId, partnerId, partnerPassword);
    const beforeKeys = new Set(rowsBefore.map(rowKey));

    const requestPayload = new URLSearchParams({
      p: password,
      nclientid: userId,
      npackid: String(packId),
      OK: 'Submit'
    });

    const requestResponse = await fetchWithRetry('http://www.kitchendraw.com/catalogspackemailreq.asp', {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: requestPayload
    }, 4, 20000);
    await requestResponse.text();

    const { rows, newRows } = await loadPartnerRowsUntilChanged(packId, partnerId, partnerPassword, beforeKeys, 5);

    const normalizedEmail = email.trim().toLowerCase();
    let matchedRow = null;
    let matchMethod = null;

    if (newRows.length === 1) {
      matchedRow = newRows[0];
      matchMethod = 'new-row-diff';
    } else if (newRows.length > 1 && normalizedEmail) {
      matchedRow = newRows.find((row) => (row.cells[1] || '').trim().toLowerCase() === normalizedEmail) || null;
      matchMethod = matchedRow ? 'new-row-diff-plus-email' : null;
    } else if (newRows.length > 1) {
      return jsonError(res, 'Request was sent, but multiple new partner rows appeared. Provide email to disambiguate.', 409, {
        packId,
        newRowsFound: newRows.length,
        newRowsPreview: newRows.slice(0, 5).map((row) => ({ id: row.id, cells: row.cells.slice(0, 3) }))
      });
    }

    if (!matchedRow && normalizedEmail) {
      matchedRow = rows.find((row) => (row.cells[1] || '').trim().toLowerCase() === normalizedEmail) || null;
      matchMethod = matchedRow ? 'fallback-email' : null;
    }

    if (!matchedRow) {
      return jsonError(res, 'Request was sent, but no activatable partner row could be identified.', 404, {
        packId,
        email: normalizedEmail || null,
        rowsBefore: rowsBefore.length,
        rowsAfter: rows.length,
        newRowsFound: newRows.length
      });
    }

    const c0Ident = matchedRow.cells[0];
    const c1Email = (matchedRow.cells[1] || normalizedEmail || '').trim().toLowerCase();
    if (!c0Ident) return jsonError(res, 'Matching row found, but c0 ident is empty.', 502, { matchMethod });

    const activateUrl = new URL('http://www.kitchendraw.com/partnersCpackrequests_DP.asp');
    activateUrl.searchParams.set('gr_id', matchedRow.id);
    activateUrl.searchParams.set('c0', c0Ident);
    activateUrl.searchParams.set('c1', c1Email);
    activateUrl.searchParams.set('c2', String(body.days || '86'));
    activateUrl.searchParams.set('c3', String(body.fullDate || '2019/08/11 18:01:26'));
    activateUrl.searchParams.set('c4', String(body.type || '2'));
    activateUrl.searchParams.set('c5', formatDateYYYYMMDD());
    activateUrl.searchParams.set('!nativeeditor_status', 'updated');

    const activateResponse = await fetchWithRetry(activateUrl.toString(), {}, 4, 20000);
    const activateText = await activateResponse.text();

    res.json({
      ok: true,
      message: 'Catalog request sent and activated.',
      packId,
      catalogId: catalogId || null,
      userId,
      email: c1Email,
      matchMethod,
      grId: matchedRow.id,
      c0: c0Ident,
      activateHttpStatus: activateResponse.status,
      activateResponsePreview: activateText.slice(0, 300)
    });
  } catch (error) {
    jsonError(res, error instanceof Error ? error.message : String(error), 500);
  }
});

app.post('/api/catalog/download', async (req, res) => {
  try {
    const body = req.body || {};
    const packid = String(body.packid || body.packId || '').trim();
    const sitecode = String(body.sitecode || body.siteCode || '').trim();
    const email = String(body.email || '').trim();
    const mdp = String(body.mdp || body.password || '').trim();
    const submit = String(body.submit || 'validate');

    if (!packid) return jsonError(res, 'packid is required.');
    if (!sitecode) return jsonError(res, 'sitecode is required.');
    if (!email) return jsonError(res, 'email is required.');
    if (!mdp) return jsonError(res, 'mdp/password is required.');

    const linkPayload = new URLSearchParams({ packid, sitecode, email, mdp, submit });
    const linkResponse = await fetchWithRetry('https://www.kitchendraw.com/ENG/catalogsdownload.asp', {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: linkPayload
    }, 4, 30000);

    const html = await linkResponse.text();
    const pacUrl = extractPacLink(html);

    if (!pacUrl) {
      return jsonError(res, 'PAC download link was not found in KitchenDraw response.', 502, {
        kitchenDrawHttpStatus: linkResponse.status,
        responsePreview: html.slice(0, 1000)
      });
    }

    const fileResponse = await fetchWithRetry(pacUrl, {}, 3, 60000);
    const filename = decodeURIComponent(pacUrl.split('/').pop() || `catalog-${packid}.PAC`).replace(/["\\/]/g, '_');

    res.setHeader('Content-Type', fileResponse.headers.get('content-type') || 'application/octet-stream');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.setHeader('Cache-Control', 'no-store');
    const contentLength = fileResponse.headers.get('content-length');
    if (contentLength) res.setHeader('Content-Length', contentLength);

    if (!fileResponse.body) return jsonError(res, 'KitchenDraw returned an empty file stream.', 502);

    const reader = fileResponse.body.getReader();
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      res.write(Buffer.from(value));
    }
    res.end();
  } catch (error) {
    if (!res.headersSent) return jsonError(res, error instanceof Error ? error.message : String(error), 500);
    res.end();
  }
});

app.use(express.static(path.join(__dirname, '..', 'public')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

const port = process.env.PORT || 3000;
if (!process.env.VERCEL) {
  app.listen(port, () => {
    console.log(`KitchenDraw Node app running on http://localhost:${port}`);
  });
}

export default app;
