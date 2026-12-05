🎯 Bunk Calculator for EduVverse

A lightweight Chrome extension for KIET's EduVverse portal (kiet.eduvverse.com) that tells you, for every subject, how many classes you can miss without dropping below your minimum attendance, or how many you must attend to get back on track.

⚠️ Unofficial project. Not affiliated with, endorsed by, or connected to KIET or ProgSolv Technologies / EduVverse.

<img width="959" height="398" alt="image" src="https://github.com/user-attachments/assets/3763de52-bc46-49e0-92bd-7516edb0288d" />


✨ Features
Per-subject "can miss" box: injected right inside each attendance card.
🟢 Safe, 🟡 only 1-2 classes of buffer, 🔴 below minimum (shows how many to attend).
What-if simulator: tap − / + on any card to simulate missing or attending more classes and see the projected percentage instantly.
Card highlight: the whole subject card turns green, yellow or red for a quick visual scan.
Floating summary panel: overall attendance and a subject-wise breakdown in one place.
"Safest to skip" and "Needs attention" tips.
Optional sorting by risk (most at-risk subject first).
Custom minimum % per subject: e.g. 75% for theory, 80% for practicals.
Copy summary: one click copies a plain-text attendance summary to your clipboard.
ON / OFF switches: a popup with a master switch and a toggle for every feature. Changes apply live, with no page reload.
Persistent settings: stored locally in your browser.
🧮 How it's calculated

Let P = classes present, T = total classes, m = minimum attendance %.

If you are at or above the minimum (P/T ≥ m%), the maximum number of classes you can still miss is:

canMiss = floor( P × 100 / m − T )

If you are below the minimum, the number of consecutive classes you must attend is:

mustAttend = ceil( (m × T − 100 × P) / (100 − m) )

Example (minimum 75%): 77 present out of 93 total (82.8%) → you can miss 9 more classes. 55 present out of 72 total (76.4%) → only 1.

📦 Installation (Developer mode)
Download this repository (Code → Download ZIP) and extract it, or clone it:
bash
git clone https://github.com/<your-username>/<repo-name>.git
Open Chrome (or any Chromium browser such as Edge, Brave) and go to chrome://extensions.
Turn on Developer mode (top-right).
Click Load unpacked and select the project folder (the one containing manifest.json).
Log in to https://kiet.eduvverse.com/, open your attendance page, and reload it.
🚀 Usage
Open the attendance page that shows your subject cards (Present / Absent / Total).
Each card now has a box showing how many classes you can miss, plus the what-if simulator.
Click 🎯 Bunk Calculator (bottom-left) for the overall summary, per-subject minimums, and the Copy summary button.
Click the extension icon in the toolbar to switch features ON/OFF or change the default minimum %.
⚙️ Settings
Setting	Description	Default
Extension ON / OFF	Master switch, removes everything from the page when off	ON
Minimum attendance %	Default threshold for all subjects	75
Box on each subject	"You can miss N classes" box	ON
What-if simulator	Miss / attend buttons with projected %	ON
Card highlight	Green / yellow / red background on the whole card	ON
Floating panel	Summary button and panel at bottom-left	ON
Sort panel by risk	Most at-risk subject first	ON
🗂️ Project structure
.
├── manifest.json   # Manifest V3 config (runs only on kiet.eduvverse.com)
├── content.js      # Finds attendance cards, calculates, renders UI
├── styles.css      # Styling for boxes, simulator, panel, highlights
├── popup.html      # Settings popup
├── popup.js        # Settings popup logic
└── README.md
🔧 How it works
A content script scans the page for cards containing "View Date Wise Attendance" and parses the text pattern PRESENT <n> ABSENT <n> TOTAL <n> from each card.
A MutationObserver re-renders when the single-page app updates the DOM.
Settings are saved with chrome.storage.local and synced live to the page via chrome.storage.onChanged.
🔒 Privacy & permissions
Only permission: storage (to remember your settings).
Runs only on https://kiet.eduvverse.com/*.
No data leaves your browser. No network requests, no analytics, no tracking. Attendance numbers are read from the page you are already viewing and processed locally.
⚠️ Limitations
The extension reads the visible text of the cards. If EduVverse changes its layout or wording (e.g. renames "Present/Absent/Total"), parsing may need an update.
The calculation uses the combined Total shown on each card. Lecture and practical sessions are not calculated separately.
Results are estimates based on the numbers displayed. Always confirm your official attendance and the university's rules (including any condonation or special policies).
Use it to plan responsibly, not as an excuse to skip classes. 😉
🛠️ Troubleshooting
Problem	Fix
Nothing appears	Make sure you're on the attendance page, the extension is ON in the popup, and reload the page.
Boxes missing on some cards	The card layout may differ. Open an issue with the card's HTML (right-click → Inspect).
Settings not applying	Reload the extension from chrome://extensions and refresh the page.
🤝 Contributing

Issues and pull requests are welcome. Ideas for improvement:

Separate lecture / practical calculation
Date-wise attendance support
Firefox support
Dark mode
📄 License

Released under the MIT License.
