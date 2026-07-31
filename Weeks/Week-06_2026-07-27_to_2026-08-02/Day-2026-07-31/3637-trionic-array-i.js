// LeetCode 3637: Trionic Array I
// Difficulty: Easy
// Topics: Array
// This is a clean JavaScript implementation in LeetCode's function format.

var isTrionic = function(nums) {
  let i=0,n=nums.length;
  while(i+1<n&&nums[i]<nums[i+1])i++;
  if(i===0||i===n-1)return false;
  while(i+1<n&&nums[i]>nums[i+1])i++;
  if(i===n-1)return false;
  while(i+1<n&&nums[i]<nums[i+1])i++;
  return i===n-1;
};
