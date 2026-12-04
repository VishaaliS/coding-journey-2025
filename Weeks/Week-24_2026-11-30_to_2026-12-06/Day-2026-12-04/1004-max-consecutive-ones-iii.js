// LeetCode 1004: Max Consecutive Ones III
// Difficulty: Medium
// Topics: Array, Binary Search, Sliding Window, Prefix Sum
// This is a clean JavaScript implementation in LeetCode's function format.

var longestOnes = function(nums, k) {
  let left = 0, zeros = 0, best = 0;
  for (let right = 0; right < nums.length; right++) { if (nums[right] === 0) zeros++; while (zeros > k) if (nums[left++] === 0) zeros--; best = Math.max(best, right - left + 1); }
  return best;
};
