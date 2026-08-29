// LeetCode 409: Longest Palindrome
// Difficulty: Easy
// Topics: Hash Table, String, Greedy
// This is a clean JavaScript implementation in LeetCode's function format.

var longestPalindrome = function(s) {
  const counts = new Map(); for (const c of s) counts.set(c, (counts.get(c) || 0) + 1);
  let length = 0, odd = false; for (const n of counts.values()) { length += Math.floor(n / 2) * 2; if (n % 2) odd = true; }
  return length + Number(odd);
};
