// LeetCode 66: Plus One
// Difficulty: Easy
// Topics: Array, Math
// This is a clean JavaScript implementation in LeetCode's function format.

var plusOne = function(digits) {
  for (let i = digits.length - 1; i >= 0; i--) {
    if (digits[i] < 9) { digits[i]++; return digits; }
    digits[i] = 0;
  }
  return [1, ...digits];
};
