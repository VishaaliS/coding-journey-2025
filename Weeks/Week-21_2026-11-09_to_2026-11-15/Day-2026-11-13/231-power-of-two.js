// LeetCode 231: Power of Two
// Difficulty: Easy
// Topics: Math, Bit Manipulation, Recursion
// This is a clean JavaScript implementation in LeetCode's function format.

var isPowerOfTwo = function(n) { return n > 0 && (n & (n - 1)) === 0; };
