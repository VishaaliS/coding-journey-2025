// LeetCode 791: Custom Sort String
// Difficulty: Medium
// Topics: Hash Table, String, Sorting
// This is a clean JavaScript implementation in LeetCode's function format.

var customSortString = function(order, s) {
  const rank = new Map([...order].map((c,i) => [c,i]));
  return [...s].sort((a,b) => (rank.get(a) ?? 26) - (rank.get(b) ?? 26)).join('');
};
