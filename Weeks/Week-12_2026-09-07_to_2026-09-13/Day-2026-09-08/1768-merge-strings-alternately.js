// LeetCode 1768: Merge Strings Alternately
// Difficulty: Easy
// Topics: Two Pointers, String
// This is a clean JavaScript implementation in LeetCode's function format.

var mergeAlternately = function(word1, word2) {
  let out = ''; for (let i=0;i<Math.max(word1.length,word2.length);i++) out += (word1[i] || '') + (word2[i] || ''); return out;
};
