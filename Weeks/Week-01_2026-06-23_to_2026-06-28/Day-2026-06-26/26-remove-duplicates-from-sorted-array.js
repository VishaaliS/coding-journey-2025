// LeetCode 26: Remove Duplicates from Sorted Array
// Difficulty: Easy
// Topics: Array, Two Pointers
// This is a clean JavaScript implementation in LeetCode's function format.

var removeDuplicates = function(nums) {
  if (nums.length === 0) return 0;
  let write = 1;
  for (let read = 1; read < nums.length; read++) {
    if (nums[read] !== nums[read - 1]) nums[write++] = nums[read];
  }
  return write;
};
