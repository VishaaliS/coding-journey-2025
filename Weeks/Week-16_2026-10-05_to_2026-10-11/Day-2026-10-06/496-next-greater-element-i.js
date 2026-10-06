// LeetCode 496: Next Greater Element I
// Difficulty: Easy
// Topics: Array, Hash Table, Stack, Monotonic Stack
// This is a clean JavaScript implementation in LeetCode's function format.

var nextGreaterElement = function(nums1, nums2) {
  const next=new Map(), stack=[];
  for(const x of nums2){while(stack.length&&stack.at(-1)<x)next.set(stack.pop(),x);stack.push(x);}
  return nums1.map(x=>next.get(x)??-1);
};
