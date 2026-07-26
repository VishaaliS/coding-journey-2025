// LeetCode 2108: Find First Palindromic String in the Array
// Difficulty: Easy
// Topics: Array, Two Pointers, String
// This is a clean JavaScript implementation in LeetCode's function format.

var firstPalindrome = function(words) {
  for(const w of words) if(w===[...w].reverse().join('')) return w;
  return '';
};
