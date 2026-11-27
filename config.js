// ============================================================
// CARVAAN YAARON KA — GITHUB PAGES CONFIGURATION
// ============================================================
// Apne 'Main Carvaan' Google Drive folder ka Apps Script URL
// aur Folder ID niche paste karke GitHub par upload kar dein.
// ============================================================

window.CARVAAN_CONFIG = {
  siteName: "CARVAAN YAARON KA",
  tagline: "Retro Radio & Google Drive Audio Vault",

  // Connection Mode: "apps_script" (Free, No API Key) ya "api_key"
  mode: "apps_script",

  // Option 1: Google Apps Script Web App URL (ends with /exec)
  // Example: "https://script.google.com/macros/s/AKfycb.../exec"
  appsScriptUrl: "",

  // Apne 'Main Carvaan' ROOT folder ka ID ya full link
  // Structure: Main Carvaan -> Artist / Geetmaala -> (optional subfolders) -> audio files
  folderId: "",

  // Option 2 (Only if mode is "api_key"): Google Cloud Drive API v3 Key
  // (API Key mode mein bade Geetmaala episodes bina size limit ke fast seek ke saath stream hote hain)
  apiKey: ""
};
