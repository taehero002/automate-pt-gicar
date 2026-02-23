document.addEventListener("DOMContentLoaded", () => {
  const settingsForm = document.getElementById("settingsForm");
  const sheetIdInput = document.getElementById("sheetId");
  const rangeInput = document.getElementById("range");
  const keyFileInput = document.getElementById("keyFile");
  const keyFileLabel = document.getElementById("keyFileLabel");
  const useServiceAccount = document.getElementById("useServiceAccount");
  const urlInput = document.getElementById("scrapeUrl");
  const fetchBtn = document.getElementById("fetchBtn");
  const saveBtn = document.getElementById("saveBtn");
  const stopBtn = document.getElementById("stopBtn");
  const statusDiv = document.getElementById("statusMessage");
  const progressContainer = document.getElementById("progressContainer");
  const progressFill = document.getElementById("progressFill");
  const progressPercent = document.getElementById("progressPercent");

  let currentData = [];
  let isScraping = false;

  console.log("Renderer script loaded, fetchBtn:", fetchBtn);

  // Listen for progress events from main process
  window.api.onProgress((data) => {
    const { percent, message } = data;
    progressFill.style.width = percent + "%";
    progressPercent.textContent = percent + "%";
    if (message) {
      statusDiv.textContent = message;
      statusDiv.className = "status info";
    }
  });

  function showStatus(message, type = "info") {
    statusDiv.textContent = message;
    statusDiv.className = `status ${type}`;
    console.log(`[${type}] ${message}`);
  }

  function showProgress(show = true) {
    if (show) {
      progressContainer.classList.add("active");
    } else {
      progressContainer.classList.remove("active");
      progressFill.style.width = "0%";
      progressPercent.textContent = "0%";
    }
  }

  function displayTable(data) {
    const tableBody = document.querySelector("table tbody");
    if (!data || data.length === 0) {
      tableBody.innerHTML = "";
      return;
    }

    tableBody.innerHTML = "";
    data.forEach((row) => {
      const tr = document.createElement("tr");
      Object.values(row).forEach((value) => {
        const td = document.createElement("td");
        td.textContent = value;
        tr.appendChild(td);
      });
      tableBody.appendChild(tr);
    });
  }

  // Fetch sheet and scrape
  fetchBtn.addEventListener("click", async () => {
    console.log("Fetch button clicked");
    if (isScraping) return;

    const sheetId = sheetIdInput.value.trim();
    const range = rangeInput.value.trim();
    const keyFilePath =
      keyFileInput.value.trim() || "../test-pt-487908-14783e134e7c.json";
    const url = urlInput.value.trim();

    console.log({ sheetId, range, keyFilePath, url });

    if (!sheetId || !range || !url) {
      showStatus("Please fill Spreadsheet ID, range and URL", "error");
      return;
    }

    if (useServiceAccount && useServiceAccount.checked && !keyFilePath) {
      showStatus("Please provide the service account JSON file path", "error");
      return;
    }

    try {
      isScraping = true;
      fetchBtn.disabled = true;
      saveBtn.disabled = true;
      stopBtn.disabled = false;

      showProgress(true);
      showStatus("Fetching sheet data...", "info");

      // Fetch sheet data
      const fetchResult = await window.api.fetchSheet(
        sheetId,
        range,
        keyFilePath,
      );
      console.log("Fetch result:", fetchResult);

      if (!fetchResult.success) throw new Error(fetchResult.error);

      currentData = fetchResult.values;
      displayTable(currentData);

      showStatus("Starting scrape...", "info");
      progressFill.style.width = "0%";
      progressPercent.textContent = "0%";

      // Scrape with progress tracking
      const scrapeResult = await window.api.scrape(url, currentData);
      console.log("Scrape result:", scrapeResult);

      showStatus("Scrape complete! Data ready to save.", "success");
      saveBtn.disabled = false;
    } catch (error) {
      console.error("Fetch/Scrape error:", error);
      showStatus(`Error: ${error.message}`, "error");
    } finally {
      isScraping = false;
      fetchBtn.disabled = false;
      stopBtn.disabled = true;
      showProgress(false);
    }
  });

  // Save to sheet
  saveBtn.addEventListener("click", async () => {
    console.log("Save button clicked");
    const sheetId = sheetIdInput.value.trim();
    const range = rangeInput.value.trim();
    const keyFilePath = keyFileInput.value.trim();

    if (!sheetId || !range) {
      showStatus("Please fill Spreadsheet ID and range", "error");
      return;
    }

    if (useServiceAccount && useServiceAccount.checked && !keyFilePath) {
      showStatus("Please provide the service account JSON file path", "error");
      return;
    }

    if (currentData.length === 0) {
      showStatus("No data to save", "error");
      return;
    }

    try {
      saveBtn.disabled = true;
      showStatus("Saving to sheet...", "info");

      const saveResult = await window.api.saveToSheet(
        sheetId,
        range,
        currentData,
        keyFilePath,
      );

      if (!saveResult.success) throw new Error(saveResult.error);

      showStatus("Data saved to sheet successfully!", "success");
    } catch (error) {
      console.error("Save error:", error);
      showStatus(`Error: ${error.message}`, "error");
    } finally {
      saveBtn.disabled = false;
    }
  });

  // Stop scrape
  stopBtn.addEventListener("click", () => {
    console.log("Stop button clicked");
    showStatus("Stopping scrape...", "info");
  });

  // Load settings from localStorage
  function loadSettings() {
    sheetIdInput.value = localStorage.getItem("sheetId") || "";
    rangeInput.value = localStorage.getItem("range") || "A:Z";
    keyFileInput.value = localStorage.getItem("keyFilePath") || "";
    urlInput.value =
      localStorage.getItem("scrapeUrl") || "https://pt.or.th/PTCigar/index.php";
    const useSA = localStorage.getItem("useServiceAccount");
    if (useServiceAccount) {
      useServiceAccount.checked = useSA === "true";
      keyFileInput.disabled = !useServiceAccount.checked;
      if (keyFileLabel)
        keyFileLabel.style.opacity = useServiceAccount.checked ? "1" : "0.6";
    }
  }

  // Save settings to localStorage
  function saveSettings() {
    localStorage.setItem("sheetId", sheetIdInput.value);
    localStorage.setItem("range", rangeInput.value);
    localStorage.setItem("keyFilePath", keyFileInput.value);
    localStorage.setItem("scrapeUrl", urlInput.value);
    if (useServiceAccount) {
      localStorage.setItem(
        "useServiceAccount",
        useServiceAccount.checked ? "true" : "false",
      );
    }
  }

  if (useServiceAccount) {
    useServiceAccount.addEventListener("change", () => {
      keyFileInput.disabled = !useServiceAccount.checked;
      if (keyFileLabel)
        keyFileLabel.style.opacity = useServiceAccount.checked ? "1" : "0.6";
      saveSettings();
    });
  }

  settingsForm.addEventListener("change", saveSettings);

  // Load on startup
  loadSettings();
  console.log("Settings loaded, app ready");
});
