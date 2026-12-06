// LeetCode 1014: Best Sightseeing Pair
// Difficulty: Medium
// Topics: Array, Dynamic Programming
// This is a clean JavaScript implementation in LeetCode's function format.

var maxScoreSightseeingPair = function(values) {
  let bestLeft = values[0], answer = -Infinity;
  for (let j = 1; j < values.length; j++) { answer = Math.max(answer, bestLeft + values[j] - j); bestLeft = Math.max(bestLeft, values[j] + j); }
  return answer;
};
