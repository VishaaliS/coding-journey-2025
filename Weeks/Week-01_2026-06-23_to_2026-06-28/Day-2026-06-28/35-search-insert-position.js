// LeetCode 35: Search Insert Position
// Difficulty: Easy
// Topics: Array, Binary Search
// This is a clean JavaScript implementation in LeetCode's function format.

var searchInsert = function(nums, target) {
  let left = 0, right = nums.length;
  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);
    if (nums[mid] < target) left = mid + 1;
    else right = mid;
  }
  return left;
};
