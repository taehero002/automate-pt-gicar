const {
  aoaToJson,
  jsonToAoa,
  aoaRowsToJson,
  jsonToAoaRows,
  flatArrayToAoa,
  aoaToFlatArray,
} = require("./src/utils");

console.log("=== Format 1: AoA to JSON ===\n");

// Test 1: AoA to JSON
const aoa = [
  ["name", "age", "city"],
  ["John", 30, "Bangkok"],
  ["Jane", 25, "Phuket"],
  ["Bob", 35, "Chiang Mai"],
];

console.log("Input (AoA - Array of Arrays):");
console.table(aoa);

const json = aoaToJson(aoa);
console.log("\nOutput (JSON):");
console.table(json);

// Test 2: JSON back to AoA
console.log("\n\n=== Format 2: JSON to AoA ===\n");

const jsonData = [
  { id: 1, product: "Apple", price: 50 },
  { id: 2, product: "Banana", price: 30 },
  { id: 3, product: "Orange", price: 40 },
];

console.log("Input (JSON):");
console.table(jsonData);

const back2aoa = jsonToAoa(jsonData);
console.log("\nOutput (AoA):");
console.table(back2aoa);

// Test 3: Flat array format
console.log("\n\n=== Format 3: Flat Array to JSON ===\n");

// Flat array: [headers..., val1..., val2..., ...]
const flatArray = [
  "name",
  "age",
  "city",
  "John",
  30,
  "Bangkok",
  "Jane",
  25,
  "Phuket",
  "Bob",
  35,
  "Chiang Mai",
];

console.log("Input (Flat Array):");
console.log(flatArray);

const fromFlat = flatArrayToAoa(flatArray, 3); // 3 = number of columns
console.log("\nConverted to JSON (rowLength=3):");
console.table(fromFlat);

// Test 4: Convert JSON to flat array
console.log("\n\n=== Format 4: JSON to Flat Array ===\n");

const flatFromJson = aoaToFlatArray(jsonData);
console.log("Input (JSON):");
console.table(jsonData);

console.log("\nOutput (Flat Array):");
console.log(flatFromJson);

console.log("\n=== All Tests Complete ===");
