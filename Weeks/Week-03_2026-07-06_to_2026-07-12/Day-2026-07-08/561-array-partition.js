// LeetCode 561: Array Partition
// Difficulty: Easy
// Topics: Array, Greedy, Sorting, Counting Sort
// This is a clean JavaScript implementation in LeetCode's function format.

var arrayPairSum = function(nums) {
  nums.sort((a, b) => a - b); let total = 0;
  for (let i = 0; i < nums.length; i += 2) total += nums[i];
  return total;
};
