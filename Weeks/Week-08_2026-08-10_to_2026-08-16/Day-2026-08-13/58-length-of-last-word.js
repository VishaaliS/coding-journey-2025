// LeetCode 58: Length of Last Word
// Difficulty: Easy
// Topics: String
// This is a clean JavaScript implementation in LeetCode's function format.

var lengthOfLastWord = function(s) { return s.trim().split(/\s+/).at(-1).length; };
