// LeetCode 191: Number of 1 Bits
// Difficulty: Easy
// Topics: Divide and Conquer, Bit Manipulation
// This is a clean JavaScript implementation in LeetCode's function format.

var hammingWeight = function(n) {
  let count = 0;
  while (n !== 0) { n &= n - 1; count++; }
  return count;
};
