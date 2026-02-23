# pt-cigar

A minimal Electron desktop app that can scrape web pages and save results to Google Sheets.

Quick start

1. Install required system packages and Node.js (if not installed).

2. Install project dependencies:

```bash
npm install electron puppeteer googleapis
```

3. Run the app in development:

```bash
npm start
```

Usage

- Enter a target URL and optional CSS selector in the app UI.
- Click "Scrape" to extract either the page title (no selector) or the text of elements matching the selector.
- Provide your Google Sheets `spreadsheetId`, a target range (e.g. `Sheet1!A1`), and a path to a Google Cloud service-account JSON key file.
- Click "Save Results to Sheet" to append the scraped rows.

Google Sheets setup

1. Create a Google Cloud project and enable the Google Sheets API.
2. Create a Service Account and download the JSON key file.
3. Share your target spreadsheet with the service account email (Grant Editor access).

Security

- Keep the service account key file private and do not commit it to source control.

Notes

- This scaffold uses Puppeteer to fetch pages; Puppeteer will download Chromium when first installed.
- For production packaging, consider `electron-builder` or `electron-forge` and updating `package.json`.
  A desktop application designed to scrape data from websites using **Playwright** and automatically update a **Google Sheet** via the Google Sheets API. Packaged as a standalone executable.

## 🚀 Features

- **GUI Interface**: Easy-to-use desktop window (built with Electron).
- **Web Scraping**: Handles modern, dynamic websites using Playwright.
- **Google Sheets Integration**: Automatically appends scraped data to your spreadsheet.
- **Standalone EXE**: Runs on Windows without requiring Node.js to be installed.

## 🛠️ Prerequisites

Before building or running the application, ensure you have the following:

1.  **Node.js**: Installed on your machine.
2.  **Google Cloud Project**:
    - Google Sheets API enabled.
    - Service Account created.
    - JSON key file downloaded.
3.  **Google Sheet**:
    - Shared with the Service Account email (as Editor).

## ⚙️ Setup and Configuration

1.  **Clone/Download this repository.**
2.  **Install Dependencies**:
    ```bash
    npm install
    ```
3.  **Configure Credentials**:
    - Place your Google Cloud Service Account JSON file in the root directory.
    - Rename it to `credentials.json`.
4.  **Configure Script**:
    - Open `main.js` (or your backend file).
    - Replace `YOUR_SPREADSHEET_ID` with the actual ID from your Google Sheet URL.

## 🖥️ Development

To run the application in development mode:

```bash
npm start
```
