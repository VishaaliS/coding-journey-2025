// LeetCode 1967: Number of Strings That Appear as Substrings in Word
// Difficulty: Easy
// Topics: Array, String
// This is a clean JavaScript implementation in LeetCode's function format.

var numOfStrings = function(patterns, word) { return patterns.reduce((n,p) => n + Number(word.includes(p)), 0); };
