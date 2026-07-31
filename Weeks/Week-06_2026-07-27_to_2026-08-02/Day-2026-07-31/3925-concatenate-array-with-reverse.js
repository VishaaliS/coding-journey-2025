// LeetCode 3925: Concatenate Array With Reverse
// Difficulty: Easy
// Topics: Array, Simulation
// This is a clean JavaScript implementation in LeetCode's function format.

var getConcatenation = function(nums) { return nums.concat([...nums].reverse()); };
