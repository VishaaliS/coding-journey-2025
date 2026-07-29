// LeetCode 3467: Transform Array by Parity
// Difficulty: Easy
// Topics: Array, Sorting, Counting
// This is a clean JavaScript implementation in LeetCode's function format.

var transformArray = function(nums) { return nums.map(x => x % 2 === 0 ? 0 : 1).sort((a, b) => a - b); };
