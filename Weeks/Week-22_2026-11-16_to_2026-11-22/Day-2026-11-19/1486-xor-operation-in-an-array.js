// LeetCode 1486: XOR Operation in an Array
// Difficulty: Easy
// Topics: Math, Bit Manipulation
// This is a clean JavaScript implementation in LeetCode's function format.

var xorOperation = function(n, start) {
  let result = 0;
  for (let i = 0; i < n; i++) result ^= start + 2 * i;
  return result;
};
