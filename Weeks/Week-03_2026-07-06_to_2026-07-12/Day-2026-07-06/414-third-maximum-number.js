// LeetCode 414: Third Maximum Number
// Difficulty: Easy
// Topics: Array, Sorting
// This is a clean JavaScript implementation in LeetCode's function format.

var thirdMax = function(nums) {
  const top = [...new Set(nums)].sort((a, b) => b - a);
  return top.length >= 3 ? top[2] : top[0];
};
