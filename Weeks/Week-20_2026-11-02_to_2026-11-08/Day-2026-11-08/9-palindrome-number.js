// LeetCode 9: Palindrome Number
// Difficulty: Easy
// Topics: Math
// This is a clean JavaScript implementation in LeetCode's function format.

var isPalindrome = function(x) { return x >= 0 && String(x) === [...String(x)].reverse().join(''); };
