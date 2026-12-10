document.addEventListener("DOMContentLoaded", () => {
  applyPrivacyConfig();
  bindPrintButton();
});

function applyPrivacyConfig() {
  if (typeof PRIVACY_CONFIG === "undefined") return;

  if (PRIVACY_CONFIG.pageTitle) {
    document.title = PRIVACY_CONFIG.pageTitle;
  }

  setText("brandName", PRIVACY_CONFIG.brandName);
  setText("scopeDesc", PRIVACY_CONFIG.scopeDescription);
  setText("lastUpdated", PRIVACY_CONFIG.lastUpdated);
  setText("policyVersion", PRIVACY_CONFIG.version);
  setText("footerBrand", PRIVACY_CONFIG.brandName);
  setText("footerYear", new Date().getFullYear());

  const sourceLink = document.getElementById("sourceLink");
  if (sourceLink && PRIVACY_CONFIG.sourceUrl) {
    sourceLink.href = PRIVACY_CONFIG.sourceUrl;
  }

  const contactEmailEl = document.getElementById("contactEmail");
  if (contactEmailEl && PRIVACY_CONFIG.contactEmail) {
    contactEmailEl.textContent = PRIVACY_CONFIG.contactEmail;
    contactEmailEl.href = `mailto:${PRIVACY_CONFIG.contactEmail}`;
  }

  const contactRepoEl = document.getElementById("contactRepoLink");
  if (contactRepoEl && PRIVACY_CONFIG.contactRepoUrl) {
    contactRepoEl.href = PRIVACY_CONFIG.contactRepoUrl;
  }
}

function bindPrintButton() {
  const btn = document.getElementById("printPolicyBtn");
  if (btn) {
    btn.addEventListener("click", () => window.print());
  }
}

function setText(id, val) {
  const el = document.getElementById(id);
  if (el && val !== undefined && val !== null) {
    el.textContent = val;
  }
}
