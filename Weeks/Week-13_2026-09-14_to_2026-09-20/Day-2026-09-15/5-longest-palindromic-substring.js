// LeetCode 5: Longest Palindromic Substring
// Difficulty: Medium
// Topics: Two Pointers, String, Dynamic Programming, Manacher
// This is a clean JavaScript implementation in LeetCode's function format.

var longestPalindrome = function(s) {
  let best = '';
  const expand = (l, r) => { while (l >= 0 && r < s.length && s[l] === s[r]) { if (r - l + 1 > best.length) best = s.slice(l, r + 1); l--; r++; } };
  for (let i = 0; i < s.length; i++) { expand(i, i); expand(i, i + 1); }
  return best;
};
