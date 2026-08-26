// LeetCode 392: Is Subsequence
// Difficulty: Easy
// Topics: Two Pointers, String, Dynamic Programming
// This is a clean JavaScript implementation in LeetCode's function format.

var isSubsequence = function(s, t) {
  let i = 0; for (const c of t) if (c === s[i]) i++;
  return i === s.length;
};
