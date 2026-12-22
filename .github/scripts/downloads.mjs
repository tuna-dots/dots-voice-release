import { execFileSync } from 'node:child_process';
import { createPublicKey, verify } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const repo = 'tuna-dots/dots-voice-release';
const prefix = 'dots-voice-v';
const base = 'https://github.com/' + repo + '/releases/';
const key = createPublicKey({format: 'jwk', key: {
  kty: 'OKP', crv: 'Ed25519',
  x: Buffer.from('058874080bc60ccdc75f362485d862e7481fb866fd73aefc9cfa937f086a50fc', 'hex').toString('base64url')
}});

function version(s) {
  if (typeof s !== 'string' || !/^\d{4}\.\d{1,2}\.\d{1,2}(?:\.\d{1,6})?$/.test(s)) {
    throw Error('Invalid version');
  }
  return s.split('.').map(Number);
}

function compare(a, b) {
  const x = version(a), y = version(b);
  for (let i = 0; i < Math.min(x.length, y.length); i++) {
    if (x[i] !== y[i]) return x[i] - y[i];
  }
  return x.length - y.length;
}

function stable(row) {
  if (!row || row.draft !== false || row.prerelease !== false || !row.tag_name.startsWith(prefix)) return false;
  try { version(row.tag_name.slice(prefix.length)); return true; }
  catch { return false; }
}

export function newest(rows, event) {
  const candidates = rows.filter(stable);
  if (stable(event)) candidates.unshift(event);
  return candidates.sort((a,b) => compare(b.tag_name.slice(prefix.length), a.tag_name.slice(prefix.length)))[0];
}

// Match the publisher's Python json.dumps(sort_keys=True, ensure_ascii=True) byte for byte.
function canonical(doc) {
  return JSON.stringify(doc, (_, obj) => obj && typeof obj === 'object' && !Array.isArray(obj)
    ? Object.fromEntries(Object.keys(obj).sort().map(k => [k, obj[k]])) : obj
  ).replace(/[\u007f-\uffff]/g, c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
}

export function signedFeed(envelope, tag) {
  const { signed, signature } = envelope;
  if (!/^[a-f0-9]{128}$/.test(signature) ||
      !verify(null, Buffer.from(canonical(signed)), key, Buffer.from(signature, 'hex')) ||
      signed.schema !== 1 || signed.product !== 'dots-voice-windows-x64' || prefix + signed.release !== tag) {
    throw Error('Invalid Dots Voice release signature or identity');
  }
  return signed;
}

export function download(doc, kind, findRelease) {
  const item = doc[kind];
  const stem = kind === 'app' ? 'DotsVoice' : 'DotsVoice-Voices';
  const name = stem + '-v' + item.version + '.zip';
  if (compare(item.version, doc.release) > 0 || compare(item.tag, doc.release) > 0 ||
      item.name !== name || !/^[a-f0-9]{64}$/.test(item.sha256)) throw Error('Invalid component');
  const tag = prefix + item.tag;
  const release = findRelease(tag);
  const asset = release.assets.find(a => a.name === name);
  if (!stable(release) || release.tag_name !== tag || !asset || asset.state !== 'uploaded' ||
      asset.size !== item.size || asset.digest !== 'sha256:' + item.sha256) {
    throw Error('Missing or mismatched ZIP for ' + kind);
  }
  return {version: item.version, page: base + 'tag/' + tag, zip: base + 'download/' + tag + '/' + name, name};
}

function replace(text, id, value) {
  const start = '<!-- dots-' + id + ' -->', end = '<!-- /dots-' + id + ' -->';
  const a = text.indexOf(start), b = text.indexOf(end);
  if (a < 0 || b <= a || a !== text.lastIndexOf(start) || b !== text.lastIndexOf(end)) {
    throw Error('Expected exactly one marker pair for ' + id);
  }
  return text.slice(0, a + start.length) + value + text.slice(b);
}

export function render(text, app, pack) {
  // Never roll a published link back when GitHub temporarily serves an older release list.
  for (const item of [app, pack]) {
    const existing = text.match(item === app ? /DotsVoice-v([\d.]+)\.zip/ : /DotsVoice-Voices-v([\d.]+)\.zip/);
    if (existing && compare(item.version, existing[1]) < 0) throw Error('Refusing a link downgrade');
  }
  const nl = text.includes('\r\n') ? '\r\n' : '\n';
  const line = nl + '**[닷츠 보이스 v' + app.version + ' 다운로드](' + app.zip +
    ')** · [릴리스 안내](' + app.page + ')' + nl;
  return replace(replace(text, 'app', line), 'voices', '[보이스팩 ZIP](' + pack.zip + ')');
}

function api(path, ...args) {
  const raw = execFileSync('gh', ['api', 'repos/' + repo + '/releases' + path, ...args],
    {encoding: 'utf8', maxBuffer: 32 * 1024 * 1024});
  return JSON.parse(raw);
}

function main() {
  const event = process.env.GITHUB_EVENT_NAME === 'release'
    ? JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8')).release : null;
  if (event && !stable(event)) return;
  const rows = api('?per_page=100', '--paginate', '--slurp').flat();
  const candidate = newest(rows, event);
  if (!candidate) throw Error('No Dots Voice release');
  const cache = new Map();
  function byTag(tag) {
    if (!cache.has(tag)) cache.set(tag, api('/tags/' + tag));
    return cache.get(tag);
  }
  const release = byTag(candidate.tag_name);
  if (!stable(release)) throw Error('Not a stable release');
  const asset = release.assets.find(a => a.name === 'update.json');
  if (asset?.state !== 'uploaded' || asset.size > 524288 || !Number.isSafeInteger(asset.id)) {
    throw Error('No valid update.json asset');
  }
  const doc = signedFeed(api('/assets/' + asset.id, '-H', 'Accept: application/octet-stream'), release.tag_name);
  const app = download(doc, 'app', byTag), pack = download(doc, 'voices', byTag);
  const original = readFileSync('README.md','utf8');
  const updated = render(original, app, pack);
  console.log('App:', app.name, 'Voices:', pack.name);
  if (updated !== original) writeFileSync('README.md', updated);
  else console.log('README already current.');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
