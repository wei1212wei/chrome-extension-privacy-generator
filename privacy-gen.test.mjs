import test from 'node:test';
import assert from 'node:assert/strict';
import { generatePrivacyAssets } from './privacy-gen.js';

test('generatePrivacyAssets builds clean privacy.html and CWS Privacy Tab copy with Gumroad API', () => {
  const res = generatePrivacyAssets({
    extName: 'FixPacket',
    devName: 'LocalFirst Indie Studio',
    contactEmail: 'dev@example.com',
    effectiveDate: '2026-12-19',
    selectedPerms: ['activeTab', 'storage', 'gumroadLicense'],
    collectsAnalytics: false
  });
  assert.equal(res.permissionCount, 3);
  assert.ok(res.privacyHtml.includes('<title>Privacy Policy — FixPacket</title>'));
  assert.ok(res.privacyHtml.includes('api.gumroad.com/v2/licenses/verify'));
  assert.ok(res.privacyHtml.includes('runs 100% locally'));
  assert.ok(res.cwsTabCopy.includes('[Permission Justifications]'));
  assert.ok(res.cwsTabCopy.includes('No, I am not using Remote code'));
});

test('generatePrivacyAssets escapes HTML special chars safely and handles offline-only mode', () => {
  const res = generatePrivacyAssets({
    extName: 'Tool <script>alert(1)</script>',
    selectedPerms: ['storage'],
    collectsAnalytics: false
  });
  assert.ok(!res.privacyHtml.includes('<script>alert(1)</script>'));
  assert.ok(res.privacyHtml.includes('&lt;script&gt;'));
  assert.ok(res.privacyHtml.includes('zero external network requests'));
});
