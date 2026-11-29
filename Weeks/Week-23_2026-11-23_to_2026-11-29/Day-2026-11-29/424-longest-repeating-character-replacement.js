// LeetCode 424: Longest Repeating Character Replacement
// Difficulty: Medium
// Topics: Hash Table, String, Sliding Window
// This is a clean JavaScript implementation in LeetCode's function format.

var characterReplacement = function(s, k) {
  const counts = new Array(26).fill(0); let left = 0, maxFreq = 0, best = 0;
  for (let right = 0; right < s.length; right++) { maxFreq = Math.max(maxFreq, ++counts[s.charCodeAt(right) - 65]); while (right - left + 1 - maxFreq > k) counts[s.charCodeAt(left++) - 65]--; best = Math.max(best, right - left + 1); }
  return best;
};
