// LeetCode 75: Sort Colors
// Difficulty: Medium
// Topics: Array, Two Pointers, Sorting, Quicksort, Bubble Sort
// This is a clean JavaScript implementation in LeetCode's function format.

var sortColors = function(nums) {
  let low = 0, mid = 0, high = nums.length - 1;
  while (mid <= high) {
    if (nums[mid] === 0) [nums[low++], nums[mid++]] = [nums[mid], nums[low]];
    else if (nums[mid] === 1) mid++;
    else [nums[mid], nums[high--]] = [nums[high], nums[mid]];
  }
  return nums;
};
