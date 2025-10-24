function sumOfDistinctElements(set1, set2) {
  let sum = 0;

  // Check elements in set1 not in set2
  for (let i = 0; i < set1.length; i++) {
    if (!set2.includes(set1[i])) {
      sum += set1[i];
    }
  }

  // Check elements in set2 not in set1
  for (let i = 0; i < set2.length; i++) {
    if (!set1.includes(set2[i])) {
      sum += set2[i];
    }
  } 

  return sum;
}

// Example usage
let set1 = [3, 1, 7, 9];
let set2 = [2, 4, 1, 9, 3];

let result = sumOfDistinctElements(set1, set2);
console.log("Sum of distinct elements =", result);
