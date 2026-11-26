// LeetCode 643: Maximum Average Subarray I
// Difficulty: Easy
// Topics: Array, Sliding Window
// This is a clean JavaScript implementation in LeetCode's function format.

var findMaxAverage = function(nums, k) {
  let sum = 0;
  for (let i = 0; i < k; i++) sum += nums[i];
  let best = sum;
  for (let i = k; i < nums.length; i++) { sum += nums[i] - nums[i - k]; best = Math.max(best, sum); }
  return best / k;
};
