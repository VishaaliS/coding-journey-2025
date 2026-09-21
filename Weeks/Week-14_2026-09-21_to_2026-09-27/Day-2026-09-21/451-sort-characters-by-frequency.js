// LeetCode 451: Sort Characters By Frequency
// Difficulty: Medium
// Topics: Hash Table, String, Sorting, Heap (Priority Queue), Bucket Sort, Counting
// This is a clean JavaScript implementation in LeetCode's function format.

var frequencySort = function(s) {
  const counts = new Map(); for (const c of s) counts.set(c, (counts.get(c) || 0) + 1);
  return [...counts].sort((a,b) => b[1] - a[1]).map(([c,n]) => c.repeat(n)).join('');
};
