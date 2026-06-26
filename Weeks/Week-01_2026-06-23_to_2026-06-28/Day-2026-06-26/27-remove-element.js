// LeetCode 27: Remove Element
// Difficulty: Easy
// Topics: Array, Two Pointers
// This is a clean JavaScript implementation in LeetCode's function format.

var removeElement = function(nums, val) {
  let write = 0;
  for (const value of nums) if (value !== val) nums[write++] = value;
  return write;
};
