// Single-source personalization config for your entire studio site & demos.
// Update these values once before deploying to GitHub Pages / Cloudflare Pages.
window.STUDIO_CONFIG = {
  brandName: "VectorOps Studio",
  tagline: "Fixed-Price B2B Automation, Interactive Web Apps & Internal Tools",
  ownerName: "Movses",
  contactEmail: "vectorops.dev@gmail.com",
  location: "Yerevan, Armenia (GMT+4 • Async Worldwide)",
  fiverrUrl: "https://vectorops.gumroad.com",
  gumroadStoreUrl: "https://vectorops.gumroad.com",
  gumroadOpsAutopilotUrl: "https://vectorops.gumroad.com/l/vmpngh",
  gumroadDashboardUrl: "https://vectorops.gumroad.com/l/sghqte",
  gumroadRoiProUrl: "https://vectorops.gumroad.com/l/cnneb",
  gumroadBundleUrl: "https://vectorops.gumroad.com/l/wmbjul",
  contraUrl: "#setup-contra",
  githubUrl: "https://github.com/vectoropsdev-boop",
  paymentNote: "Payoneer (US ACH / Card), Direct SWIFT Wire, or Contra / Fiverr Escrow",
  availabilityBadge: "2 Project Slots Open This Month",
};

document.addEventListener("DOMContentLoaded", () => {
  const cfg = window.STUDIO_CONFIG;
  document.querySelectorAll("[data-brand]").forEach((el) => (el.textContent = cfg.brandName));
  document.querySelectorAll("[data-owner]").forEach((el) => (el.textContent = cfg.ownerName));
  document.querySelectorAll("[data-email]").forEach((el) => {
    el.textContent = cfg.contactEmail;
    if (el.tagName === "A") el.href = `mailto:${cfg.contactEmail}`;
  });
  document.querySelectorAll("[data-location]").forEach((el) => (el.textContent = cfg.location));
  document.querySelectorAll("[data-payment]").forEach((el) => (el.textContent = cfg.paymentNote));
  document.querySelectorAll("[data-availability]").forEach((el) => (el.textContent = cfg.availabilityBadge));
});
