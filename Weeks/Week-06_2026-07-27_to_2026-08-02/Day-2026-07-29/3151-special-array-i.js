// LeetCode 3151: Special Array I
// Difficulty: Easy
// Topics: Array
// This is a clean JavaScript implementation in LeetCode's function format.

var isArraySpecial = function(nums) {
  for (let i = 1; i < nums.length; i++) if (nums[i] % 2 === nums[i - 1] % 2) return false;
  return true;
};
