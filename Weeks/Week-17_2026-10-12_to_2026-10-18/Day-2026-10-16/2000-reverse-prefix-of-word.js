// LeetCode 2000: Reverse Prefix of Word
// Difficulty: Easy
// Topics: Two Pointers, String, Stack
// This is a clean JavaScript implementation in LeetCode's function format.

var reversePrefix = function(word, ch) {
  const i=word.indexOf(ch); return i<0 ? word : [...word.slice(0,i+1)].reverse().join('') + word.slice(i+1);
};
