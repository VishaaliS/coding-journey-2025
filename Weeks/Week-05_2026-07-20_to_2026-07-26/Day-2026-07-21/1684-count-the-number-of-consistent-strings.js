// LeetCode 1684: Count the Number of Consistent Strings
// Difficulty: Easy
// Topics: Array, Hash Table, String, Bit Manipulation, Counting
// This is a clean JavaScript implementation in LeetCode's function format.

var countConsistentStrings = function(allowed, words) {
  const set = new Set(allowed); let count = 0;
  for (const word of words) if ([...word].every(ch => set.has(ch))) count++;
  return count;
};
