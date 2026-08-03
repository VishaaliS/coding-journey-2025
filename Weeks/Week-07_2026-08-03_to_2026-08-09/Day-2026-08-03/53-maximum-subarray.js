// LeetCode 53: Maximum Subarray
// Difficulty: Medium
// Topics: Array, Divide and Conquer, Dynamic Programming
// This is a clean JavaScript implementation in LeetCode's function format.

var maxSubArray = function(nums) {
  let best = nums[0], ending = nums[0];
  for (let i = 1; i < nums.length; i++) {
    ending = Math.max(nums[i], ending + nums[i]);
    best = Math.max(best, ending);
  }
  return best;
};
