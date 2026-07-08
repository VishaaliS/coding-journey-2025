// LeetCode 485: Max Consecutive Ones
// Difficulty: Easy
// Topics: Array
// This is a clean JavaScript implementation in LeetCode's function format.

var findMaxConsecutiveOnes = function(nums) {
  let best = 0, run = 0;
  for (const value of nums) { run = value ? run + 1 : 0; best = Math.max(best, run); }
  return best;
};
