// LeetCode 896: Monotonic Array
// Difficulty: Easy
// Topics: Array
// This is a clean JavaScript implementation in LeetCode's function format.

var isMonotonic = function(nums) {
  let up=true,down=true;for(let i=1;i<nums.length;i++){if(nums[i]<nums[i-1])up=false;if(nums[i]>nums[i-1])down=false;}return up||down;
};
