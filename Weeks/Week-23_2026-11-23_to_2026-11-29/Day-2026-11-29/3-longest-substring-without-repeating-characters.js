// LeetCode 3: Longest Substring Without Repeating Characters
// Difficulty: Medium
// Topics: Hash Table, String, Sliding Window
// This is a clean JavaScript implementation in LeetCode's function format.

var lengthOfLongestSubstring = function(s) {
  const last = new Map(); let left = 0, best = 0;
  for (let right = 0; right < s.length; right++) { if (last.has(s[right])) left = Math.max(left, last.get(s[right]) + 1); last.set(s[right], right); best = Math.max(best, right - left + 1); }
  return best;
};
