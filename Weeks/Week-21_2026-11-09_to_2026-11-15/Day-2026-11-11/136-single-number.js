// LeetCode 136: Single Number
// Difficulty: Easy
// Topics: Array, Bit Manipulation
// This is a clean JavaScript implementation in LeetCode's function format.

var singleNumber = function(nums) {
  let answer = 0;
  for (const value of nums) answer ^= value;
  return answer;
};
