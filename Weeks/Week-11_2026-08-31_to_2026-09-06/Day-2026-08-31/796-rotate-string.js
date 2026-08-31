// LeetCode 796: Rotate String
// Difficulty: Easy
// Topics: String, String Matching
// This is a clean JavaScript implementation in LeetCode's function format.

var rotateString = function(s, goal) { return s.length === goal.length && (s + s).includes(goal); };
