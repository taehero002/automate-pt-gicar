const scraper = require("./src/scraper");

async function runTest() {
  console.log("=== Scraper Debug Test ===");
  console.log("Testing scraper against https://pt.or.th/PTCigar/index.php\n");

  try {
    console.log("Calling scraper.scrape()...\n");
    const result = await scraper.scrape(
      "https://pt.or.th/PTCigar/index.php",
      null,
    );

    console.log("\n✓ Scrape completed");
    console.log("\nResults:");
    result.forEach((r, i) => {
      console.log(
        `  [${i + 1}] text="${r.text}" | url="${r.url}" | when="${r.when}"`,
      );
    });
  } catch (error) {
    console.error("\n✗ Scrape failed with error:");
    console.error("Error message:", error.message);
    console.error("Stack trace:", error.stack);
  }

  console.log("\n=== Test Complete ===");
  // process.exit(0);
}

runTest();
