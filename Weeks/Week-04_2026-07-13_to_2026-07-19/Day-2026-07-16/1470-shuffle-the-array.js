// LeetCode 1470: Shuffle the Array
// Difficulty: Easy
// Topics: Array
// This is a clean JavaScript implementation in LeetCode's function format.

var shuffle = function(nums, n) {
  const result = [];
  for (let i = 0; i < n; i++) result.push(nums[i], nums[i + n]);
  return result;
};
