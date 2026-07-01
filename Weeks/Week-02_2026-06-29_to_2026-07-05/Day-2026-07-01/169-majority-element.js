// LeetCode 169: Majority Element
// Difficulty: Easy
// Topics: Array, Hash Table, Divide and Conquer, Sorting, Counting, Boyer–Moore Majority Vote Algorithm
// This is a clean JavaScript implementation in LeetCode's function format.

var majorityElement = function(nums) {
  let candidate, count = 0;
  for (const value of nums) {
    if (count === 0) candidate = value;
    count += value === candidate ? 1 : -1;
  }
  return candidate;
};
