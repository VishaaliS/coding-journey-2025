// LeetCode 290: Word Pattern
// Difficulty: Easy
// Topics: Hash Table, String
// This is a clean JavaScript implementation in LeetCode's function format.

var wordPattern = function(pattern, s) {
  const words = s.split(' '); if (pattern.length !== words.length) return false;
  const a = new Map(), b = new Map();
  for (let i = 0; i < pattern.length; i++) { if ((a.has(pattern[i]) && a.get(pattern[i]) !== words[i]) || (b.has(words[i]) && b.get(words[i]) !== pattern[i])) return false; a.set(pattern[i], words[i]); b.set(words[i], pattern[i]); }
  return true;
};
