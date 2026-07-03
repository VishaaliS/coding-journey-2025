// LeetCode 268: Missing Number
// Difficulty: Easy
// Topics: Array, Hash Table, Math, Binary Search, Bit Manipulation, Sorting
// This is a clean JavaScript implementation in LeetCode's function format.

var missingNumber = function(nums) {
  let result = nums.length;
  for (let i = 0; i < nums.length; i++) result ^= i ^ nums[i];
  return result;
};
