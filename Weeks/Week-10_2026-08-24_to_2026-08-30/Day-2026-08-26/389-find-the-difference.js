// LeetCode 389: Find the Difference
// Difficulty: Easy
// Topics: Hash Table, String, Bit Manipulation, Sorting
// This is a clean JavaScript implementation in LeetCode's function format.

var findTheDifference = function(s, t) {
  let result = 0; for (const c of s + t) result ^= c.charCodeAt(0); return String.fromCharCode(result);
};
