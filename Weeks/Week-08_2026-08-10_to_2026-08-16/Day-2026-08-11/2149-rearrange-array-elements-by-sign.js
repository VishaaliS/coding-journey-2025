// LeetCode 2149: Rearrange Array Elements by Sign
// Difficulty: Medium
// Topics: Array, Two Pointers, Simulation
// This is a clean JavaScript implementation in LeetCode's function format.

var rearrangeArray = function(nums) {
  const answer = Array(nums.length); let p = 0, n = 1;
  for (const x of nums) if (x > 0) { answer[p] = x; p += 2; } else { answer[n] = x; n += 2; }
  return answer;
};
