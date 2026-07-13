// LeetCode 922: Sort Array By Parity II
// Difficulty: Easy
// Topics: Array, Two Pointers, Sorting
// This is a clean JavaScript implementation in LeetCode's function format.

var sortArrayByParityII = function(nums) {
  for (let even = 0, odd = 1; even < nums.length; even += 2) {
    if (nums[even] % 2) { while (nums[odd] % 2) odd += 2; [nums[even], nums[odd]] = [nums[odd], nums[even]]; }
  }
  return nums;
};
