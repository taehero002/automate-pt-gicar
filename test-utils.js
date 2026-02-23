const { aoaToJson, jsonToAoa } = require("./src/utils");

console.log("=== AoA to JSON Conversion Test ===\n");

// Test 1: AoA to JSON
const aoa = [
  ["name", "age", "city"],
  ["John", 30, "Bangkok"],
  ["Jane", 25, "Phuket"],
  ["Bob", 35, "Chiang Mai"],
];

console.log("Input (Array of Arrays):");
console.table(aoa);

const json = aoaToJson(aoa);
console.log("\nOutput (JSON - Array of Objects):");
console.table(json);
console.log("\nJSON:", JSON.stringify(json, null, 2));

// Test 2: JSON back to AoA
console.log("\n\n=== JSON to AoA Conversion Test ===\n");

const jsonData = [
  { id: 1, product: "Apple", price: 50 },
  { id: 2, product: "Banana", price: 30 },
  { id: 3, product: "Orange", price: 40 },
];

console.log("Input (JSON - Array of Objects):");
console.table(jsonData);

const back2aoa = jsonToAoa(jsonData);
console.log("\nOutput (Array of Arrays):");
console.table(back2aoa);

console.log("\n=== Test Complete ===");
