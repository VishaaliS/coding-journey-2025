// LeetCode 560: Subarray Sum Equals K
// Difficulty: Medium
// Topics: Array, Hash Table, Prefix Sum
// This is a clean JavaScript implementation in LeetCode's function format.

var subarraySum = function(nums, k) {
  const counts = new Map([[0, 1]]); let prefix = 0, answer = 0;
  for (const value of nums) { prefix += value; answer += counts.get(prefix - k) || 0; counts.set(prefix, (counts.get(prefix) || 0) + 1); }
  return answer;
};
