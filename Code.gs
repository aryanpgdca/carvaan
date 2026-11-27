// ============================================================
// CARVAAN YAARON KA — RECURSIVE GOOGLE APPS SCRIPT (Code.gs)
// ============================================================
// Folder Mapping Supported Automatically:
//   Main Carvaan (Root Folder ID yahan daalein)
//     ├── Artist
//     │     ├── (Optional: Kishore Kumar / Lata / etc. subfolders)
//     │     └── audio files (.mp3, .m4a, .wav, .ogg, .flac, .aac)
//     └── Geetmaala
//           ├── (Optional: Year / Episode subfolders)
//           └── audio files
//
// Steps:
// 1. https://script.google.com -> New Project
// 2. Purana saara code DELETE karein aur yeh poora code paste karein
// 3. Niche DEFAULT_FOLDER_ID mein apne 'Main Carvaan' folder ka ID daalein
// 4. Save -> Deploy -> New deployment -> Web app
//    - Execute as: Me
//    - Who has access: Anyone
// 5. Mila hua Web App URL (/exec) config.js mein paste kar dein
// ============================================================

var DEFAULT_FOLDER_ID = "YAHAN_MAIN_CARVAAN_FOLDER_ID_DAALEIN";
var MAX_DEPTH = 4;
var MAX_STREAM_BYTES = 18 * 1024 * 1024; // 18 MB safe limit for Apps Script base64 relay

var AUDIO_EXT_REGEX = /\.(mp3|m4a|aac|wav|ogg|oga|flac|opus|webm|wma)$/i;

function doGet(e) {
  try {
    var params = (e && e.parameter) ? e.parameter : {};

    // Mode A: Audio Stream Relay (?streamId=FILE_ID)
    if (params.streamId) {
      var file = DriveApp.getFileById(params.streamId);
      var size = file.getSize();
      if (size > MAX_STREAM_BYTES) {
        return jsonOut({
          ok: false,
          tooLarge: true,
          size: size,
          error: "File is larger than 18MB; using Drive Player fallback."
        });
      }
      var blob = file.getBlob();
      var mime = blob.getContentType() || inferMimeFromName(file.getName());
      var b64 = Utilities.base64Encode(blob.getBytes());
      return jsonOut({
        ok: true,
        id: file.getId(),
        name: file.getName(),
        mimeType: mime,
        size: size,
        base64: b64
      });
    }

    // Mode B: Recursive Library Scan (Main Carvaan -> Artist / Geetmaala -> Audio Files)
    var rootId = extractFolderId(params.folderId || DEFAULT_FOLDER_ID);
    if (!rootId || rootId === "YAHAN_MAIN_CARVAAN_FOLDER_ID_DAALEIN") {
      return jsonOut({
        ok: false,
        error: "Main Carvaan Folder ID set nahi hai. Code.gs mein DEFAULT_FOLDER_ID update karein."
      });
    }

    var rootFolder = DriveApp.getFolderById(rootId);
    var tracks = [];
    var sectionsMap = {};

    scanFolderRecursive(rootFolder, [], 0, tracks, sectionsMap);

    // Natural sort by section, subfolder, then track name
    tracks.sort(function(a, b) {
      var s = a.section.localeCompare(b.section);
      if (s !== 0) return s;
      var sf = a.subFolder.localeCompare(b.subFolder);
      if (sf !== 0) return sf;
      return a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: "base" });
    });

    var sections = Object.keys(sectionsMap).sort();

    return jsonOut({
      ok: true,
      rootName: rootFolder.getName(),
      sections: sections,
      total: tracks.length,
      tracks: tracks
    });
  } catch (err) {
    return jsonOut({
      ok: false,
      error: err && err.message ? err.message : String(err)
    });
  }
}

function scanFolderRecursive(folder, pathParts, depth, tracks, sectionsMap) {
  if (depth > MAX_DEPTH) return;

  var section = pathParts.length >= 1 ? pathParts[0] : "Main";
  var subFolder = pathParts.length >= 2 ? pathParts.slice(1).join(" / ") : "";

  if (pathParts.length >= 1) {
    sectionsMap[section] = true;
  }

  var files = folder.getFiles();
  while (files.hasNext()) {
    var f = files.next();
    var mime = f.getMimeType() || "";
    var name = f.getName() || "";

    if (mime.indexOf("audio/") === 0 || AUDIO_EXT_REGEX.test(name)) {
      if (pathParts.length === 0) sectionsMap["Main"] = true;
      tracks.push({
        id: f.getId(),
        name: name,
        mimeType: mime.indexOf("audio/") === 0 ? mime : inferMimeFromName(name),
        size: f.getSize(),
        createdTime: f.getDateCreated().toISOString(),
        section: section,
        subFolder: subFolder,
        folderPath: pathParts.length ? pathParts.join(" / ") : folder.getName()
      });
    }
  }

  var subFolders = folder.getFolders();
  while (subFolders.hasNext()) {
    var sf = subFolders.next();
    scanFolderRecursive(sf, pathParts.concat([sf.getName()]), depth + 1, tracks, sectionsMap);
  }
}

function extractFolderId(input) {
  if (!input) return "";
  var str = String(input).trim();
  var m1 = str.match(/folders\/([a-zA-Z0-9_-]+)/);
  if (m1 && m1[1]) return m1[1];
  var m2 = str.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (m2 && m2[1]) return m2[1];
  return str;
}

function inferMimeFromName(name) {
  var lower = String(name || "").toLowerCase();
  if (lower.endsWith(".mp3")) return "audio/mpeg";
  if (lower.endsWith(".m4a") || lower.endsWith(".aac")) return "audio/mp4";
  if (lower.endsWith(".wav")) return "audio/wav";
  if (lower.endsWith(".ogg") || lower.endsWith(".oga") || lower.endsWith(".opus")) return "audio/ogg";
  if (lower.endsWith(".flac")) return "audio/flac";
  return "audio/mpeg";
}

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
