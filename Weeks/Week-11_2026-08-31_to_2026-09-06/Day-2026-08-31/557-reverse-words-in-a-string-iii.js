// LeetCode 557: Reverse Words in a String III
// Difficulty: Easy
// Topics: Two Pointers, String
// This is a clean JavaScript implementation in LeetCode's function format.

var reverseWords = function(s) { return s.split(' ').map(w => [...w].reverse().join('')).join(' '); };
