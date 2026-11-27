# Carvaan Yaaron Ka — Google Drive Audio Streaming Website

Retro-modern **Carvaan** radio web app jo seedha aapke Google Drive ke **Main Carvaan** folder structure ko map karke audio gaane aur Geetmaala episodes stream karti hai.

## Supported Folder Structure (Automatic Mapping)
```text
Main Carvaan/                 <-- Sirf is ROOT folder ka ID dena hai
├── Artist/                   <-- "Artist" station button automatic ban jayega
│   ├── Kishore Kumar/        <-- Sub-folder chips automatic ban jayenge (optional)
│   │   └── Mere Sapno Ki Rani.mp3
│   ├── Lata Mangeshkar/
│   │   └── Lag Ja Gale.mp3
│   └── direct-song.mp3       <-- Direct files bhi detect hongi
└── Geetmaala/                <-- "Geetmaala" station button automatic ban jayega
    ├── 1970s/                <-- Optional subfolders
    │   └── Episode 01.mp3
    └── Geetmaala Special.mp3
```

## Setup Guide (3 Minutes)

### Step 1: Google Drive Folder Public Karein
1. Google Drive mein **`Main Carvaan`** folder par right-click karein -> **Share**.
2. **General access** ko **"Anyone with the link"** aur role **"Viewer"** set karein (is se andar ke `Artist`, `Geetmaala` aur saari audio files automatically public ho jayengi).
3. **`Main Carvaan`** folder ka link/ID copy kar lein.

### Step 2: Google Apps Script Deploy Karein (Free, No API Key)
1. [https://script.google.com](https://script.google.com) open karein -> **New Project**.
2. Editor ka poora purana code **delete** karein aur is ZIP ki **`Code.gs`** file ka code paste karein.
3. `YAHAN_MAIN_CARVAAN_FOLDER_ID_DAALEIN` ki jagah apna **Main Carvaan Folder ID** paste karein aur **Save** karein.
4. **Deploy -> New deployment -> Web app**:
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
5. **Deploy** karein aur mila hua `/exec` Web App URL copy kar lein.

> **Pro Tip (Long Geetmaala Episodes > 18MB):** Apps Script mode mein 18MB tak ke gaane native Carvaan visualizer & seek bar ke saath chalte hain aur 18MB se bade episodes automatic built-in Drive Player mein play hote hain. Agar aap bade episodes ko bhi full native seek bar ke saath chalana chahte hain, to **Drive API v3 Key** mode use kar sakte hain.

### Step 3: `config.js` Update & GitHub Pages Upload
1. `config.js` open karke `appsScriptUrl` aur `folderId` paste karein.
2. GitHub par naya **Public** repo banayein (jaise `carvaan-yaaron-ka`) aur ZIP ki saari files (`index.html`, `config.js`, `Code.gs`, `.nojekyll`, `README.md`) upload kar dein.
3. **Settings -> Pages -> Branch: `main` -> `/ (root)` -> Save**.
4. 1-2 minute mein aapka **Carvaan Yaaron Ka** live ho jayega!
