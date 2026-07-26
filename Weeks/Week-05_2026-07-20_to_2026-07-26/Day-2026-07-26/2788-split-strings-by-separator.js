// LeetCode 2788: Split Strings by Separator
// Difficulty: Easy
// Topics: Array, String
// This is a clean JavaScript implementation in LeetCode's function format.

var splitWordsBySeparator = function(words, separator) {
  return words.flatMap(w => w.split(separator)).filter(Boolean);
};
