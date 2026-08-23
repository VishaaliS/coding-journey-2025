// LeetCode 387: First Unique Character in a String
// Difficulty: Easy
// Topics: Hash Table, String, Queue, Counting
// This is a clean JavaScript implementation in LeetCode's function format.

var firstUniqChar = function(s) {
  const counts = new Map(); for (const c of s) counts.set(c, (counts.get(c) || 0) + 1);
  for (let i = 0; i < s.length; i++) if (counts.get(s[i]) === 1) return i;
  return -1;
};
