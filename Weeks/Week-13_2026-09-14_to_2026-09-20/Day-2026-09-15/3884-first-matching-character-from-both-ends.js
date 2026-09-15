// LeetCode 3884: First Matching Character From Both Ends
// Difficulty: Easy
// Topics: Two Pointers, String
// This is a clean JavaScript implementation in LeetCode's function format.

var firstMatchingCharacter = function(s) {
  for(let i=0;i<s.length;i++) if(s[i]===s[s.length-1-i]) return i;
  return -1;
};
