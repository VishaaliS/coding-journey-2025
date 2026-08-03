// LeetCode 49: Group Anagrams
// Difficulty: Medium
// Topics: Array, Hash Table, String, Sorting
// This is a clean JavaScript implementation in LeetCode's function format.

var groupAnagrams = function(strs) {
  const groups = new Map();
  for (const word of strs) {
    const key = [...word].sort().join('');
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(word);
  }
  return [...groups.values()];
};
