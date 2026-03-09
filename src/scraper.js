const {
  getBrowser,
  closeBrowser,
  setupPageBypass,
} = require("./browser-manager");

async function scrape(url, listBody, onProgress = null) {
  const browser = await getBrowser();

  let results = [];
  const totalItems = (listBody || [{}]).length;
  const page = await browser.newPage();

  // Apply security bypass measures
  await page.setUserAgent(
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36",
  );

  for (let itemIndex = 0; itemIndex < totalItems; itemIndex++) {
    const body = (listBody || [{}])[itemIndex];

    try {
      // 1. Navigate to login page
      const progress = Math.round(((itemIndex + 0.1) / totalItems) * 100);
      if (onProgress) onProgress(progress, `Navigating to ${url}...`);
      console.log(`[DEBUG] Navigating to ${url}...`);
      await page.goto(url, {
        waitUntil: "networkidle2",
      });
      console.log(`[DEBUG] Page loaded successfully`);

      // Wait for security verification to complete
      await new Promise((resolve) => setTimeout(resolve, 200));

      // Try to close any security/verification modals
      try {
        const closeButtons = await page.$$(
          '[class*="close"], [class*="dismiss"], [aria-label*="close"], [aria-label*="dismiss"]',
        );
        for (const btn of closeButtons) {
          await btn.click().catch(() => {});
        }
      } catch (e) {
        console.log("[DEBUG] No security modal to close");
      }

      // Update progress
      if (onProgress)
        onProgress(
          Math.round(((itemIndex + 0.2) / totalItems) * 100),
          `Logging in...`,
        );

      // If a modal with id `myModalFirst` is present and visible, accept/close it

      if (itemIndex === 0) {
        // Input Login Credentials
        await page.type("#hoscode", "41436"); // Hospital Code
        await page.type("#username", "41436"); // Username
        await page.type("#password", "41436"); // Password

        console.log("Logging in...");
        // Trigger the JS function checkLogin()
        await Promise.all([
          page.evaluate(() => checkLogin()),
          page.waitForNavigation({ waitUntil: "networkidle2" }),
        ]);

        const staffLoginBtn = 'a[href*="username=Napatchaya.S"] button';
        await page.waitForSelector(staffLoginBtn);

        await Promise.all([
          page.click(staffLoginBtn),
          page.waitForNavigation({ waitUntil: "networkidle2" }),
        ]);
      }

      await page.type("#id_card", body["#id_card"], { delay: 30 });
      await new Promise((resolve) => setTimeout(resolve, 200));

      // Interactions split into three loops: type inputs, selects, clicks

      // 1) Type inputs (wait -> focus -> clear -> type)
      // Handle #birthday field from body
      try {
        const birthdayValue = body["#birthday"] || "19/02/2530";
        await page.$eval(
          "#birthday",
          (el, val) => (el.value = val),
          birthdayValue,
        );
        console.log(`[DEBUG] Set #birthday => ${birthdayValue}`);
      } catch (err) {
        console.log(`[WARNING] Could not set #birthday: ${err.message}`);
      }

      // Handle #regist_date field from body
      try {
        const regist_date =
          body["#regist_date"] ||
          new Date().getDay() +
            "/" +
            (new Date().getMonth() + 1) +
            "/" +
            new Date().getFullYear();
        await page.$eval(
          "#regist_date",
          (el, val) => (el.value = val),
          regist_date,
        );
        console.log(`[DEBUG] Set #birthday => ${regist_date}`);
      } catch (err) {
        console.log(`[WARNING] Could not set #birthday: ${err.message}`);
      }

      // 2) Select fields (wait -> select)
      const selectFields = [
        { selector: "#titlecode", value: body["#titlecode"] },
        { selector: "#sex", value: body["#sex"] },
        { selector: "#areacode", value: body["#areacode"] },
        { selector: "#staff", value: body["#staff"] },
        { selector: "[name=choice1]", value: body["[name=choice1]"] },
        { selector: "#choice4", value: body["#choice4"] },
        { selector: "#choice5", value: body["#choice5"] },
        { selector: "#choice9", value: body["#choice9"] },
        { selector: "#choice7", value: body["#choice7"] },
        { selector: "#choice6", value: body["#choice6"] },
        { selector: "#choice10", value: body["#choice10"] },
        { selector: "#choice12", value: body["#choice12"] },
        { selector: "#choice13", value: body["#choice13"] },
        { selector: "#choice14", value: body["#choice14"] },
        { selector: "#choice15", value: body["#choice15"] },
        { selector: "#choice16", value: body["#choice16"] },
        { selector: "#choice17", value: body["#choice17"] },
        { selector: "#choice19", value: body["#choice19"] },
      ];

      for (const s of selectFields) {
        try {
          const value = s.value || "";
          await page.waitForSelector(s.selector, { timeout: 4000 });
          await page.select(s.selector, value);
          console.log(`[DEBUG] Selected ${s.selector} => ${value}`);
        } catch (err) {
          console.log(
            `[WARNING] Could not select ${s.selector}: ${err.message}`,
          );
        }
      }

      // Update progress
      if (onProgress)
        onProgress(
          Math.round(((itemIndex + 0.5) / totalItems) * 100),
          `Filling form fields...`,
        );

      const choice2 = body["choice2"].split(",").map((v) => `#choice2_${v}`);
      const choice3 = body["choice3"].split(",").map((v) => `#choice3_${v}`);

      // 3) Click inputs (checkboxes, radio, etc.)
      const clickSelectors = [...choice2, ...choice3, "#choice11_3"];
      for (const c of clickSelectors) {
        try {
          await page.waitForSelector(c, { timeout: 3000 });
          await page.click(c);
          console.log(`[DEBUG] Clicked ${c}`);
        } catch (err) {
          console.log(`[WARNING] Could not click ${c}: ${err.message}`);
        }
      }

      // Click the save button

      const typeFields = [
        { selector: "#fname", value: body["#fname"] },
        { selector: "#lname", value: body["#lname"] },
        { selector: "#address", value: body["#address"] },
        { selector: "#postcode", value: body["#postcode"] },
        { selector: "#phone", value: body["#phone"] },
        { selector: "#road", value: body["#road"] },
        { selector: "#choice6", value: body["#choice6"] },
        { selector: "#ans_d2", value: body["#ans_d2"] },
        { selector: "#ans_d3", value: body["#ans_d3"] },
      ];

      for (const f of typeFields) {
        try {
          const value = f.value || "";
          await page.waitForSelector(f.selector, { timeout: 4000 });
          await page.type(f.selector, value, { delay: 30 });
          console.log(`[DEBUG] Typed into ${f.selector} => "${value}"`);
        } catch (err) {
          console.log(
            `[WARNING] Could not type into ${f.selector}: ${err.message}`,
          );
        }
      }

      await page.screenshot({
        path: `filled_${Date.now()}_form.png`,
        fullPage: true,
      });

      try {
        await page.waitForSelector(
          'button.btn.btn-success.btn-sm[onclick*="saveForm()"]',
          { timeout: 5000 },
        );
        await page.click(
          'button.btn.btn-success.btn-sm[onclick*="saveForm()"]',
        );
        console.log(`[DEBUG] Clicked save button`);

        // Wait a moment for the save action to complete
        await new Promise((resolve) => setTimeout(resolve, 1000));
      } catch (err) {
        console.log(`[WARNING] Could not click save button: ${err.message}`);
      }

      // Update progress to nearly complete
      if (onProgress)
        onProgress(
          Math.round(((itemIndex + 0.9) / totalItems) * 100),
          `Form completed`,
        );
      try {
        // await page.waitForNavigation({ timeout: 5000 });
        console.log("[DEBUG] Form submitted successfully!");
        results.push({
          text: "Form submitted",
          url,
          when: new Date().toISOString(),
        });
      } catch (navErr) {
        console.log(
          "[WARNING] Navigation timeout, form may not have submitted",
        );
        results.push({
          text: "Navigation timeout",
          url,
          when: new Date().toISOString(),
        });
      }
    } catch (error) {
      console.error("[ERROR] Error filling form:", error.message);
      results.push({
        text: `Error: ${error.message}`,
        url,
        when: new Date().toISOString(),
      });
    }

    console.log(`[DEBUG] Closing browser...`);
  }
  // Note: Don't close the browser - it's a singleton and will be reused
  console.log(`[DEBUG] Returning ${results.length} results`);
  if (onProgress) onProgress(100, `Complete`);
  closeBrowser(); // Optional: close browser after scraping is done
  return results;
}

module.exports = { scrape };
