// LeetCode 438: Find All Anagrams in a String
// Difficulty: Medium
// Topics: Hash Table, String, Sliding Window
// This is a clean JavaScript implementation in LeetCode's function format.

var findAnagrams = function(s, p) {
  const need = new Array(26).fill(0), window = new Array(26).fill(0), out = [];
  for (const c of p) need[c.charCodeAt(0) - 97]++;
  for (let i = 0; i < s.length; i++) { window[s.charCodeAt(i) - 97]++; if (i >= p.length) window[s.charCodeAt(i - p.length) - 97]--; if (i >= p.length - 1 && window.every((x,j) => x === need[j])) out.push(i - p.length + 1); }
  return out;
};
