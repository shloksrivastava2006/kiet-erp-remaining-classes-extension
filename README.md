# 🎯 Bunk Calculator for EduVverse

**Smart Attendance Tracker & Bunk Calculator for KIET Students**

A lightweight, feature-rich Chrome Extension designed for the KIET EduVverse student portal. It helps students monitor subject-wise attendance, calculate safe bunk limits, and determine how many consecutive classes they need to attend to meet the minimum attendance requirement.

> ⚠️ **Disclaimer:** This is an unofficial, independent project. It is not affiliated with, endorsed by, or associated with KIET Group of Institutions, ProgSolv Technologies, or EduVverse.

---

## 📸 Preview
<img width="1918" height="796" alt="image" src="https://github.com/user-attachments/assets/0e921b9b-a1ae-490c-82e6-49c77df672a3" />

The extension integrates directly into the EduVverse attendance page, providing real-time attendance insights without navigating away from the portal.

---

## ✨ Features

### 📊 1. Subject-wise Bunk Calculator
- Displays how many classes you can safely miss for each subject.
- Automatically calculates attendance based on the minimum percentage.
- Color-coded indicators:
  - 🟢 Green – Safe to miss classes.
  - 🟡 Yellow – Limited attendance buffer.
  - 🔴 Red – Attendance below the required threshold.

### 🧮 2. What-if Attendance Simulator
- Use `−` and `+` buttons to simulate missed or attended classes.
- Instantly calculates projected attendance.
- Helps understand how attendance changes before making decisions.

### 🎨 3. Smart Attendance Card Highlights
- Highlights each subject card based on attendance status.
- Makes it easy to identify subjects requiring attention.

### 📌 4. Floating Summary Dashboard
- Displays overall attendance insights.
- Provides a subject-wise attendance breakdown.
- Shows the safest subjects and subjects needing attention.

### ⚙️ 5. Custom Attendance Settings
- Set different minimum attendance percentages for individual subjects.
- Example:
  - Theory: 75%
  - Practical: 80%
- Settings are saved locally in your browser.

### 🔄 6. Feature Controls
- Master ON/OFF switch.
- Enable or disable individual features.
- Changes apply instantly without reloading the page.

### 📋 7. Copy Attendance Summary
- Copy your complete attendance summary with one click.
- Easy-to-read plain-text format.

### ↕️ 8. Smart Sorting
- Sort subjects by attendance risk.
- Identify the subjects that need immediate attention.

---

## 🧮 Attendance Calculation

The extension uses mathematical formulas to calculate the maximum classes you can miss or the number of consecutive classes you need to attend.

**Variables:**
- `P` = Classes Present
- `T` = Total Classes
- `m` = Minimum Required Attendance (%)

### Case 1: Attendance is Above Minimum

If your attendance is equal to or above the required percentage:

`Can Miss = floor((P × 100 / m) − T)`

### Case 2: Attendance is Below Minimum

If your attendance is below the required percentage:

`Must Attend = ceil((m × T − 100 × P) / (100 − m))`

### Example

Suppose:
- Present = 77
- Total = 93
- Minimum Attendance = 75%

Current Attendance = 82.8%

**Result: You can miss up to 9 additional classes**, assuming no other attendance-policy restrictions.

---

## 📦 Installation Guide

Currently, the extension can be installed manually using Chrome Developer Mode.

### Step 1: Download the Repository

Download the project using:

`Code → Download ZIP`

Alternatively, clone it:

```bash
git clone https://github.com/YOUR_USERNAME/kiet-remaining-classes-extension.git
```

### Step 2: Extract the ZIP

Extract the downloaded ZIP file to a folder on your computer.

### Step 3: Open Chrome Extensions

Navigate to:

`chrome://extensions/`

### Step 4: Enable Developer Mode

Enable the **Developer mode** toggle in the top-right corner.

### Step 5: Load Extension

1. Click on **Load unpacked**.
2. Select the extracted project folder.
3. Make sure the selected folder contains `manifest.json`.

### Step 6: Start Using

1. Log in to the KIET EduVverse portal.
2. Open your attendance page.
3. Refresh the page.
4. Your Bunk Calculator will appear automatically!

---

## 🚀 How to Use

1. Open the EduVverse attendance page.
2. View subject-wise attendance cards.
3. Check the number of classes you can miss.
4. Use the simulator to test different attendance scenarios.
5. Open the floating dashboard for an overall summary.
6. Customize attendance thresholds through the extension popup.

---

## ⚙️ Default Settings

| Setting | Default |
|---|---|
| Extension | ON |
| Minimum Attendance | 75% |
| Subject-wise Bunk Box | ON |
| What-if Simulator | ON |
| Card Highlights | ON |
| Floating Dashboard | ON |
| Risk-based Sorting | ON |

---

## 🗂️ Project Structure

```text
kiet-remaining-classes-extension/
│
├── manifest.json
├── content.js
├── styles.css
├── popup.html
├── popup.js
└── README.md
```

---

## 🔧 Technologies Used

- JavaScript
- HTML5
- CSS3
- Chrome Extension Manifest V3
- Chrome Storage API
- MutationObserver API

---

## 🔒 Privacy & Permissions

Your privacy matters.

- Uses only the Chrome `storage` permission.
- Runs only on the KIET EduVverse portal.
- Does not collect personal information.
- Does not send attendance data to external servers.
- No analytics or tracking.
- All attendance calculations happen locally in your browser.

**Your attendance data stays on your device.**

---

## ⚠️ Limitations

- Works with the attendance information displayed on EduVverse.
- Changes to the portal's layout may affect attendance detection.
- Calculates using the combined total displayed on each subject card.
- Lecture and practical attendance are not calculated separately.
- Results are estimates, not official attendance records.
- Always verify your attendance with the official portal and institutional rules.

---

## 🛠️ Troubleshooting

| Problem | Solution |
|---|---|
| Extension not appearing | Check whether the extension is ON and refresh the attendance page. |
| Missing attendance boxes | Verify that subject cards display Present, Absent and Total. |
| Settings not updating | Reload the extension from `chrome://extensions/`. |
| Extension not working | Check for updates to the EduVverse page layout. |

---

## 🤝 Contributing

Contributions, bug reports, and feature suggestions are welcome!

Potential improvements:

- Separate theory and practical attendance calculations.
- Date-wise attendance tracking.
- Firefox browser support.
- Dark mode.
- Improved attendance analytics.

Feel free to open an Issue or submit a Pull Request.

---

## 📄 License

This project is licensed under the **MIT License**.

---

## 👨‍💻 Developer

Shlok Srivastava

Independent Student Project

Built to make attendance tracking easier and smarter for KIET students.

⭐ If you find this project useful, consider giving this repository a Star!

---

**Made with ❤️ for KIET Students.**
