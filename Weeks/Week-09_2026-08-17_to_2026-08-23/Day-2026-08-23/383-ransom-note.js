// LeetCode 383: Ransom Note
// Difficulty: Easy
// Topics: Hash Table, String, Counting
// This is a clean JavaScript implementation in LeetCode's function format.

var canConstruct = function(ransomNote, magazine) {
  const counts = new Map(); for (const c of magazine) counts.set(c, (counts.get(c) || 0) + 1);
  for (const c of ransomNote) { if (!counts.get(c)) return false; counts.set(c, counts.get(c) - 1); }
  return true;
};
