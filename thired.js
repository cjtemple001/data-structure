
//useing array
// Step 1: Initialize the two sets (arrays)
let set1 = [3, 1, 7, 9];
let set2 = [2, 4, 1, 9, 3];

// Step 2: Initialize sum = 0
let sum = 0;

// Step 3: Compare each element in set1 with set2
for (let i = 0; i < set1.length; i++) {
  if (!set2.includes(set1[i])) {   // if element not found in set2
    sum += set1[i];                // add it to the sum
  }
}

// Step 4: Compare each element in set2 with set1 (vice versa)
for (let i = 0; i < set2.length; i++) {
  if (!set1.includes(set2[i])) {   // if element not found in set1
    sum += set2[i];                // add it to the sum
  }
}

// Step 5: Display the result
console.log("Sum of distinct elements =", sum);
