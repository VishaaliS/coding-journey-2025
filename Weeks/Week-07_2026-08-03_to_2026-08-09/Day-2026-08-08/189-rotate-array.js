// LeetCode 189: Rotate Array
// Difficulty: Medium
// Topics: Array, Math, Two Pointers
// This is a clean JavaScript implementation in LeetCode's function format.

var rotate = function(nums, k) {
  const n = nums.length; k %= n;
  const reverse = (l, r) => { while (l < r) [nums[l++], nums[r--]] = [nums[r], nums[l]]; };
  reverse(0, n - 1); reverse(0, k - 1); reverse(k, n - 1);
};
