// LeetCode 724: Find Pivot Index
// Difficulty: Easy
// Topics: Array, Prefix Sum
// This is a clean JavaScript implementation in LeetCode's function format.

var pivotIndex = function(nums) {
  const total = nums.reduce((a, b) => a + b, 0); let left = 0;
  for (let i = 0; i < nums.length; i++) { if (left === total - left - nums[i]) return i; left += nums[i]; }
  return -1;
};
