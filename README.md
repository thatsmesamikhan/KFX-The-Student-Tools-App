<div align="center">

# 🎓 KFX — The Student Tools App

**A React Native toolkit built for students of Khawaja Fareed University of Engineering & Information Technology (KFUEIT)**

</div>

---

## 📖 About

**KFX** is an all-in-one student utility app built specifically for KFUEIT students, bringing together the tools students actually reach for during a semester — calculating GPA, scanning assignments, shrinking PDFs for portal uploads, and finding the right university bus — into a single, clean, mobile-first app.

---

## ✨ Features

### 📊 SGPA / CGPA Calculator
- Calculate **Semester GPA (SGPA)** and **Cumulative GPA (CGPA)** based on course credit hours and grades.
- Automatically generates a **progress graph** across semesters, so students can visually track academic performance over time.
- Add, edit, or remove semesters and courses on the fly.

### 📄 Document Scanner
- Turns your phone camera into a **document scanner** — capture assignments, notes, or forms and convert them into clean, cropped documents.
- Save scans as **images** or **PDF**.
- **Share directly** as PDF or image to WhatsApp, email, or any installed app.

### 🗜️ PDF Compressor
- Compresses PDF files down to **under 2MB**, matching the upload requirement of the **KFUEIT Student Portal**.
- Ideal for compressing scanned assignments and documents before submission — no more failed uploads due to file size.

### 🚌 Bus Route Finder
- Parses the official **university bus schedule PDF** and converts it into structured **JSON** data.
- Presents routes and timings through a clean, searchable UI.
- Students can **search by route, stop, or timing** using a simple text field — no more scrolling through a static PDF.

---

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| Framework | React Native (`@react-native-community/cli`) |
| Language | TypeScript |
| Data Visualization | Charting library for GPA progress graphs |
| Document Handling | Camera-based scanning, image-to-PDF conversion |
| PDF Processing | PDF compression engine |
| Data Parsing | PDF-to-JSON pipeline for bus schedule data |

---

## 🚀 Getting Started

> **Note**: Make sure you have completed the [React Native environment setup guide](https://reactnative.dev/docs/set-up-your-environment) before proceeding.

### 1. Install dependencies

```sh
npm install
# OR
yarn install
```

### 2. Start Metro

```sh
npm start
# OR
yarn start
```

### 3. Build and run the app

With Metro running, open a new terminal window from the project root and run:

**Android**
```sh
npm run android
# OR
yarn android
```

**iOS**

Install CocoaPods dependencies first (only needed on first clone or after native dependency changes):

```sh
bundle install
bundle exec pod install
```

Then run:

```sh
npm run ios
# OR
yarn ios
```

If everything is set up correctly, KFX will launch in your Android Emulator, iOS Simulator, or connected device.

---

## 📱 App Modules Overview

```
KFX
├── GPA Calculator        → SGPA / CGPA computation + progress graph
├── Document Scanner       → Image capture → crop → export (image/PDF)
├── PDF Compressor          → Compress PDFs to <2MB for portal upload
└── Bus Route Finder        → PDF schedule → JSON → searchable route UI
```

---

## 🎯 Purpose

KFX was built as a real-world showcase project — combining native device features (camera, file handling), data processing (PDF parsing, compression), and clean UI/UX design into one production-style React Native app tailored to a specific university community.

---

## 🐞 Troubleshooting

If you run into issues during setup, refer to the official [React Native Troubleshooting guide](https://reactnative.dev/docs/troubleshooting).

---

## 📚 Learn More

- [React Native Documentation](https://reactnative.dev/docs/getting-started)
- [React Native Environment Setup](https://reactnative.dev/docs/environment-setup)

---

## 📄 License

This project is proprietary. All rights reserved © KFX. This repository is shared for portfolio and evaluation purposes only — reproduction, redistribution, or reuse of the source code without explicit permission is not permitted.

---

<div align="center">
Built for the students of Khawaja Fareed University of Engineering & Information Technology
</div>
