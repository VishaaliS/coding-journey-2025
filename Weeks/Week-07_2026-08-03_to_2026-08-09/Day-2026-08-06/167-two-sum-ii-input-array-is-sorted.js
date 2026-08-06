// LeetCode 167: Two Sum II - Input Array Is Sorted
// Difficulty: Medium
// Topics: Array, Two Pointers, Binary Search
// This is a clean JavaScript implementation in LeetCode's function format.

var twoSum = function(numbers, target) {
  let left = 0, right = numbers.length - 1;
  while (left < right) {
    const sum = numbers[left] + numbers[right];
    if (sum === target) return [left + 1, right + 1];
    if (sum < target) left++; else right--;
  }
  return [];
};
