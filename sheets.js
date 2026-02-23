const { google } = require("googleapis");
const fs = require("fs");
const path = require("path");

async function getAuth(keyFilePath) {
  const keyFile = JSON.parse(fs.readFileSync(keyFilePath, "utf8"));
  const auth = new google.auth.GoogleAuth({
    credentials: keyFile,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
  return auth;
}

async function getValues({ sheetId, range, keyFilePath }) {
  try {
    const auth = await getAuth(keyFilePath);
    const sheets = google.sheets({ version: "v4", auth });

    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: sheetId,
      range: range,
    });

    return response.data.values || [];
  } catch (error) {
    console.error("Error fetching sheet:", error);
    throw error;
  }
}

async function appendRows({ sheetId, range, rows, keyFilePath }) {
  try {
    const auth = await getAuth(keyFilePath);
    const sheets = google.sheets({ version: "v4", auth });

    // Convert rows to 2D array if needed
    const values = Array.isArray(rows[0])
      ? rows
      : rows.map((r) => Object.values(r));

    const response = await sheets.spreadsheets.values.append({
      spreadsheetId: sheetId,
      range: range,
      valueInputOption: "USER_ENTERED",
      resource: {
        values: values,
      },
    });

    return response.data;
  } catch (error) {
    console.error("Error appending to sheet:", error);
    throw error;
  }
}

module.exports = {
  getValues,
  appendRows,
};
