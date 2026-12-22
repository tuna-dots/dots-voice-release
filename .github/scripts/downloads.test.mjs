import test from 'node:test';
import assert from 'node:assert/strict';
import { newest, signedFeed, download, render } from './downloads.mjs';

// Public, signed v2026.12.22.1 manifest. No private signing key is needed.
const example = {
  "signature": "324b6fec97c88e31f2a780188c4ddaff5ffaf2a9aded61a18f2caa8163a0ec2e47ef6862855dc1f470e00f4253887ad455d31659bce3882c558030ed6582a703",
  "signed": {
    "app": {
      "name": "DotsVoice-v2026.12.22.1.zip",
      "sha256": "f3e14ddb974a19598c12581dd632d7247b0aba9462458ccff025fc2e03a5021a",
      "size": 214479040,
      "tag": "2026.12.22.1",
      "version": "2026.12.22.1"
    },
    "product": "dots-voice-windows-x64",
    "release": "2026.12.22.1",
    "schema": 1,
    "voices": {
      "name": "DotsVoice-Voices-v2026.12.22.zip",
      "sha256": "24f5d0383b576de46ee47772f36c836a4738096b3612e95c77056d9fb2045de8",
      "size": 190204211,
      "tag": "2026.12.22",
      "version": "2026.12.22"
    }
  }
};
const tag = 'dots-voice-v' + example.signed.release;
const row = (tag_name, extra = {}) => ({tag_name, draft:false, prerelease:false, ...extra});
const zip = item => ({name:item.name, size:item.size, state:'uploaded', digest:'sha256:' + item.sha256});
const find = t => row(t, {assets:[zip(t === tag ? example.signed.app : example.signed.voices)]});
const body = 'intro\r\n<!-- dots-app -->\r\nold\r\n<!-- /dots-app -->\r\nmanual <!-- dots-voices -->pack<!-- /dots-voices --> end';

test('select stable Dots Voice versions numerically even with a delayed release list', () => {
  const rows = [
    row('dots-voice-v2026.12.22.9'), row('dots-voice-v2026.12.22.10'),
    row('dots-voice-v2028.1.1', {draft:true}), row('dots-voice-v2029.1.1', {prerelease:true}),
    row('dots-voice-v2026.99.9-beta'), row('v2030.01.31'), row('modules')
  ];
  assert.equal(newest(rows, row(tag)).tag_name,'dots-voice-v2026.12.22.10');
  assert.equal(newest(rows, row('dots-voice-v2027.01.05')).tag_name,'dots-voice-v2027.01.05');
  assert.equal(newest(rows.slice(2)), undefined);
});

test('reject an unsigned change, incorrect tag, wrong hash or unavailable asset', () => {
  const doc = signedFeed(example, tag);
  assert.throws(() => signedFeed(example, tag + '1'));
  const changed = structuredClone(example);
  changed.signed.app.name = 'other.zip';
  assert.throws(() => signedFeed(changed, tag));
  assert.throws(() => download(doc,'app',t => row(t,{assets:[]})));
  assert.throws(() => download(doc,'app',t => row(t,{assets:[{...zip(doc.app),digest:'sha256:bad'}]})));
  assert.throws(() => download(doc,'voices',t => ({...find(t),prerelease:true})));
});

test('app and voice links use independent tags, preserve prose, and ignore student-only changes', () => {
  const doc = signedFeed(example,tag);
  const refresh = data => text => render(text,download(data,'app',find),download(data,'voices',find));
  const next = refresh(doc)(body);
  assert.ok(next.includes('/download/' + tag + '/' + doc.app.name));
  assert.ok(next.includes('/tag/' + tag));
  assert.ok(next.includes('/download/dots-voice-v2026.12.22/' + doc.voices.name));
  assert.ok(next.startsWith('intro\r\n<!-- dots-app -->\r\n**['));
  assert.ok(next.endsWith('<!-- /dots-voices --> end'));
  assert.equal(refresh({...doc,release:'2026.12.23',students:[{}]})(next),next);
  assert.throws(() => refresh(doc)(next.replace('DotsVoice-v2026.12.22.1.zip','DotsVoice-v2026.12.22.11.zip')));
  assert.throws(() => refresh(doc)(body.replace('<!-- dots-app -->','')));
  assert.throws(() => refresh(doc)(body + '<!-- dots-voices -->'));
});
