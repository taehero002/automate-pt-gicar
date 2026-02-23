/**
 * Convert an array of arrays (AoA) to an array of objects (JSON)
 * First row is treated as headers/keys
 * @param {Array<Array>} aoa - Array of arrays, e.g. [["name", "age"], ["John", 30], ...]
 * @returns {Array<Object>} Array of objects with headers as keys
 */
function aoaToJson(aoa) {
  if (!Array.isArray(aoa) || aoa.length === 0) {
    console.warn("[aoaToJson] Input is empty or not an array");
    return [];
  }

  const headers = aoa[0];
  if (!Array.isArray(headers)) {
    console.warn("[aoaToJson] First row is not an array");
    return [];
  }

  const result = [];
  for (let i = 1; i < aoa.length; i++) {
    const row = aoa[i];
    if (!Array.isArray(row)) {
      console.warn(`[aoaToJson] Row ${i} is not an array, skipping`);
      continue;
    }

    const obj = {};
    for (let j = 0; j < headers.length; j++) {
      const key = headers[j];
      obj[key] = row[j] !== undefined ? row[j] : null;
    }
    result.push(obj);
  }

  return result;
}

/**
 * Convert an array of objects (JSON) to an array of arrays (AoA)
 * @param {Array<Object>} jsonArray - Array of objects, e.g. [{name: "John", age: 30}, ...]
 * @returns {Array<Array>} Array of arrays with first row as headers
 */
function jsonToAoa(jsonArray) {
  if (!Array.isArray(jsonArray) || jsonArray.length === 0) {
    console.warn("[jsonToAoa] Input is empty or not an array");
    return [];
  }

  // Get all unique keys from all objects
  const keysSet = new Set();
  jsonArray.forEach((obj) => {
    if (typeof obj === "object" && obj !== null) {
      Object.keys(obj).forEach((key) => keysSet.add(key));
    }
  });

  const headers = Array.from(keysSet);
  const result = [headers];

  jsonArray.forEach((obj) => {
    if (typeof obj === "object" && obj !== null) {
      const row = headers.map((key) =>
        obj[key] !== undefined ? obj[key] : null,
      );
      result.push(row);
    }
  });

  return result;
}

/**
 * Convert array of row arrays to array of objects (similar to aoaToJson but clearer naming)
 * [[header1, header2], [val1, val2], [val3, val4]] => [{header1: val1, header2: val2}, ...]
 * @param {Array<Array>} rows - Array of row arrays
 * @returns {Array<Object>} Array of objects
 */
function aoaRowsToJson(rows) {
  return aoaToJson(rows);
}

/**
 * Convert array of objects back to array of row arrays
 * [{header1: val1, header2: val2}, ...] => [[header1, header2], [val1, val2], ...]
 * @param {Array<Object>} jsonArray - Array of objects
 * @returns {Array<Array>} Array of row arrays
 */
function jsonToAoaRows(jsonArray) {
  return jsonToAoa(jsonArray);
}

/**
 * Convert flat arrays (format: [header1, header2, val1, val2, val3, val4, ...])
 * to array of objects based on row length
 * @param {Array} flatArray - Flat array with headers followed by values
 * @param {Number} rowLength - Number of columns per row (length of header row)
 * @returns {Array<Object>} Array of objects
 */
function flatArrayToAoa(flatArray, rowLength) {
  if (!Array.isArray(flatArray) || flatArray.length === 0) {
    console.warn("[flatArrayToAoa] Input is empty or not an array");
    return [];
  }

  if (!rowLength || rowLength < 1) {
    console.warn("[flatArrayToAoa] rowLength must be > 0");
    return [];
  }

  const headers = flatArray.slice(0, rowLength);
  const values = flatArray.slice(rowLength);
  const result = [];

  for (let i = 0; i < values.length; i += rowLength) {
    const row = values.slice(i, i + rowLength);
    if (row.length > 0) {
      const obj = {};
      for (let j = 0; j < headers.length; j++) {
        obj[headers[j]] = row[j] !== undefined ? row[j] : null;
      }
      result.push(obj);
    }
  }

  return result;
}

/**
 * Convert array of objects to flat array format
 * [{header1: val1, header2: val2}, ...] => [header1, header2, val1, val2, ...]
 * @param {Array<Object>} jsonArray - Array of objects
 * @returns {Array} Flat array
 */
function aoaToFlatArray(jsonArray) {
  if (!Array.isArray(jsonArray) || jsonArray.length === 0) {
    console.warn("[aoaToFlatArray] Input is empty or not an array");
    return [];
  }

  const keysSet = new Set();
  jsonArray.forEach((obj) => {
    if (typeof obj === "object" && obj !== null) {
      Object.keys(obj).forEach((key) => keysSet.add(key));
    }
  });

  const headers = Array.from(keysSet);
  const result = [...headers];

  jsonArray.forEach((obj) => {
    if (typeof obj === "object" && obj !== null) {
      headers.forEach((key) => {
        result.push(obj[key] !== undefined ? obj[key] : null);
      });
    }
  });

  return result;
}

module.exports = {
  aoaToJson,
  jsonToAoa,
  aoaRowsToJson,
  jsonToAoaRows,
  flatArrayToAoa,
  aoaToFlatArray,
};
