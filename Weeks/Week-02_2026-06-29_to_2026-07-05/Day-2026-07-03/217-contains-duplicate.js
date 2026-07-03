// LeetCode 217: Contains Duplicate
// Difficulty: Easy
// Topics: Array, Hash Table, Sorting
// This is a clean JavaScript implementation in LeetCode's function format.

var containsDuplicate = function(nums) { return new Set(nums).size !== nums.length; };
