// LeetCode 283: Move Zeroes
// Difficulty: Easy
// Topics: Array, Two Pointers
// This is a clean JavaScript implementation in LeetCode's function format.

var moveZeroes = function(nums) {
  let write = 0;
  for (const value of nums) if (value !== 0) nums[write++] = value;
  while (write < nums.length) nums[write++] = 0;
};
