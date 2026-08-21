// LeetCode 344: Reverse String
// Difficulty: Easy
// Topics: Two Pointers, String
// This is a clean JavaScript implementation in LeetCode's function format.

var reverseString = function(s) {
  for (let l = 0, r = s.length - 1; l < r; l++, r--) [s[l], s[r]] = [s[r], s[l]];
};
