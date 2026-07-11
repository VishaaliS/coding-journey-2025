// LeetCode 905: Sort Array By Parity
// Difficulty: Easy
// Topics: Array, Two Pointers, Sorting
// This is a clean JavaScript implementation in LeetCode's function format.

var sortArrayByParity = function(nums) {
  let left = 0, right = nums.length - 1;
  while (left < right) {
    if (nums[left] % 2 > nums[right] % 2) [nums[left], nums[right]] = [nums[right], nums[left]];
    if (nums[left] % 2 === 0) left++; if (nums[right] % 2 === 1) right--;
  }
  return nums;
};
