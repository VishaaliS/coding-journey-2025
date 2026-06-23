// LeetCode 14: Longest Common Prefix
// Difficulty: Easy
// Topics: Array, String, Trie
// This is a clean JavaScript implementation in LeetCode's function format.

var longestCommonPrefix = function(strs) {
  if (!strs.length) return '';
  let prefix = strs[0];
  for (const word of strs.slice(1)) { while (!word.startsWith(prefix)) prefix = prefix.slice(0, -1); }
  return prefix;
};
