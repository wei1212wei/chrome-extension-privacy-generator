/**
 * 2026 Chrome Web Store Privacy Policy (privacy.html) & CWS Privacy Practices Generator
 * Pure ES module with zero dependencies — shared by index.html & node --test.
 */

export const PERM_OPTIONS = [
  {
    id: 'activeTab',
    label: 'activeTab (only when user clicks extension icon)',
    disclosure: 'activeTab: Accessed strictly upon explicit user click to inspect or operate on the currently active tab. No background browsing history is read or logged.'
  },
  {
    id: 'storage',
    label: 'storage (save preferences & settings locally)',
    disclosure: 'storage: Used solely to persist user settings and local state via chrome.storage.local on the user device.'
  },
  {
    id: 'scripting',
    label: 'scripting (inject local bundled scripts on click)',
    disclosure: 'scripting: Used strictly after user invocation to inject bundled local scripts into the active tab; zero remote code is fetched or executed.'
  },
  {
    id: 'clipboardWrite',
    label: 'clipboardWrite (1-click copy button)',
    disclosure: 'clipboardWrite: Used solely when the user clicks a Copy button to place output onto the system clipboard.'
  },
  {
    id: 'gumroadLicense',
    label: 'Optional Gumroad License Key Verification (api.gumroad.com)',
    disclosure: 'host_permissions (https://api.gumroad.com/*): Used exclusively when a user voluntarily enters a Pro license key to verify purchase validity with Gumroad API. No browsing data is ever transmitted.'
  }
];

function escHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function generatePrivacyAssets({
  extName = 'My Local-First Extension',
  devName = 'Indie Developer Studio',
  contactEmail = 'support@example.com',
  effectiveDate = '2026-12-19',
  singlePurpose = 'Provide a focused local-first browser productivity utility with zero cloud tracking.',
  selectedPerms = ['activeTab', 'storage', 'gumroadLicense'],
  collectsAnalytics = false
} = {}) {
  const name = String(extName || '').trim() || 'My Local-First Extension';
  const dev = String(devName || '').trim() || 'Indie Developer Studio';
  const email = String(contactEmail || '').trim() || 'support@example.com';
  const date = String(effectiveDate || '').trim() || '2026-12-19';
  const purpose = String(singlePurpose || '').trim() || 'Provide a focused local-first browser utility.';
  const permSet = new Set(Array.isArray(selectedPerms) ? selectedPerms : []);

  const activeDetails = PERM_OPTIONS.filter((p) => permSet.has(p.id));
  const hasGumroad = permSet.has('gumroadLicense');

  const dataSection = collectsAnalytics
    ? `<p>We collect anonymized, aggregated usage metrics solely to improve extension stability. We never sell user data or collect browsing history.</p>`
    : `<p><strong>${escHtml(name)} runs 100% locally in your browser.</strong> We do not collect, store, transmit, or sell personal browsing history, page contents, form inputs, or analytics telemetry.</p>`;

  const networkSection = hasGumroad
    ? `<p>If you voluntarily choose to activate a Pro license, your entered license key is sent solely over HTTPS to Gumroad's official license verification API (<code>https://api.gumroad.com/v2/licenses/verify</code>) to validate your purchase. No page content or browsing history is included.</p>`
    : `<p>This extension makes zero external network requests and operates completely offline once installed.</p>`;

  const permListHtml = activeDetails.length
    ? `<ul>\n${activeDetails.map((p) => `    <li>${escHtml(p.disclosure)}</li>`).join('\n')}\n  </ul>`
    : `<p>This extension requests no sensitive browser permissions.</p>`;

  const privacyHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Privacy Policy — ${escHtml(name)}</title>
  <style>
    body { max-width: 760px; margin: 40px auto; padding: 0 18px; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #0f172a; line-height: 1.7; }
    h1 { margin-bottom: 4px; }
    .meta { color: #64748b; font-size: 14px; margin-bottom: 24px; }
    h2 { margin-top: 26px; font-size: 18px; color: #0f766e; }
    code { background: #f1f5f9; padding: 2px 5px; border-radius: 4px; }
  </style>
</head>
<body>
  <h1>Privacy Policy — ${escHtml(name)}</h1>
  <div class="meta">Developer: ${escHtml(dev)} · Effective Date: ${escHtml(date)}</div>

  <h2>1. Overview &amp; Single Purpose</h2>
  <p>${escHtml(purpose)}</p>
  ${dataSection}

  <h2>2. Permissions &amp; Local Storage</h2>
  ${permListHtml}

  <h2>3. External Network Requests</h2>
  ${networkSection}

  <h2>4. Limited Use &amp; Non-Sale Certification</h2>
  <p>We certify that user data is never sold to third parties, never transferred for advertising or creditworthiness purposes, and strictly complies with the Chrome Web Store User Data Policy (including Limited Use requirements).</p>

  <h2>5. Contact</h2>
  <p>For privacy questions or data deletion requests, contact <strong>${escHtml(dev)}</strong> at <a href="mailto:${escHtml(email)}">${escHtml(email)}</a>.</p>
</body>
</html>
`;

  const cwsTabCopy = [
    `=== CHROME WEB STORE PRIVACY PRACTICES TAB (COPY-PASTE) ===`,
    '',
    `[Single Purpose Description]`,
    purpose,
    '',
    `[Permission Justifications]`,
    ...(activeDetails.length ? activeDetails.map((p) => `- ${p.disclosure}`) : ['- No special permissions requested.']),
    '',
    `[Remote Code Declaration]`,
    `No, I am not using Remote code. All JavaScript, HTML, and CSS are bundled locally inside the extension package.`,
    '',
    `[Data Usage Certification]`,
    collectsAnalytics
      ? `Only minimal anonymized diagnostics; zero sale or transfer to third parties.`
      : hasGumroad
        ? `No browsing or personal data collected. Only optional user-entered license keys are verified via https://api.gumroad.com/v2/licenses/verify. Certify all 3 Chrome Web Store Limited Use checkboxes.`
        : `Zero user data collected or transmitted. Certify all 3 Chrome Web Store Limited Use checkboxes.`
  ].join('\n');

  return {
    privacyHtml,
    cwsTabCopy,
    permissionCount: activeDetails.length
  };
}
