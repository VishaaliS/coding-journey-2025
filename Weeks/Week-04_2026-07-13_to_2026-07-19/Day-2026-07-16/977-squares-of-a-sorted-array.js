// LeetCode 977: Squares of a Sorted Array
// Difficulty: Easy
// Topics: Array, Two Pointers, Sorting
// This is a clean JavaScript implementation in LeetCode's function format.

var sortedSquares = function(nums) {
  const result = Array(nums.length); let l = 0, r = nums.length - 1;
  for (let i = r; i >= 0; i--) { const a = nums[l] ** 2, b = nums[r] ** 2; if (a > b) { result[i] = a; l++; } else { result[i] = b; r--; } }
  return result;
};
