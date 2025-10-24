// --- Dot Product Function ---
// v1 and v2 are arrays (passed by reference), n is a number (passed by value)
function dot_product(v1, v2, n) {
  let ps = 0; // variable to store the dot product

  // Nested loop (loop inside another)
  for (let i = 0; i < n; i++) {
    for (let j = i; j <= i; j++) { // inner loop runs once (for demonstration)
      ps += v1[i] * v2[j]; // multiply matching elements and add
    }
  }

  return ps; // return the scalar product (passed by value)
}

// --- Main Procedure ---
// vectors1 and vectors2 are arrays of vectors (passed by reference)
function checkOrthogonalPairs(vectors1, vectors2) {
  let n = vectors1[0].length; // size of each vector (passed by value)

  for (let i = 0; i < vectors1.length; i++) {
    let v1 = vectors1[i];
    let v2 = vectors2[i];

    // Call the dot_product function
    let ps = dot_product(v1, v2, n);

    console.log(`Pair ${i + 1}: dot product = ${ps}`);

    // Check orthogonality
    if (ps === 0) {
      console.log("→ These vectors are ORTHOGONAL ✅");
    } else {
      console.log("→ These vectors are NOT orthogonal ❌");
    }

    console.log("---------------------------");
  }
}

// --- Example Input ---
let vectors1 = [
  [1, 2, 3],
  [2, -1, 0],
  [0, 5, 2]
];

let vectors2 = [
  [4, -2, 1],
  [1, 2, 0],
  [3, 0, -7]
];

// --- Run the program ---
checkOrthogonalPairs(vectors1, vectors2);
