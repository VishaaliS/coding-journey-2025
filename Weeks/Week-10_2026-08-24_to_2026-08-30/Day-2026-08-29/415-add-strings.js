// LeetCode 415: Add Strings
// Difficulty: Easy
// Topics: Math, String, Simulation
// This is a clean JavaScript implementation in LeetCode's function format.

var addStrings = function(num1, num2) {
  let i = num1.length - 1, j = num2.length - 1, carry = 0, out = '';
  while (i >= 0 || j >= 0 || carry) { const sum = (i >= 0 ? +num1[i--] : 0) + (j >= 0 ? +num2[j--] : 0) + carry; out = (sum % 10) + out; carry = Math.floor(sum / 10); }
  return out;
};
