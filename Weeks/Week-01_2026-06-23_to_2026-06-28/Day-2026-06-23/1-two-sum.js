// LeetCode 1: Two Sum
// Difficulty: Easy
// Topics: Array, Hash Table
// This is a clean JavaScript implementation in LeetCode's function format.

var twoSum = function(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return [];
};
