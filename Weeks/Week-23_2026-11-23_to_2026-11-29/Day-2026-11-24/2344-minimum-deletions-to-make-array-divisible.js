// LeetCode 2344: Minimum Deletions to Make Array Divisible
// Difficulty: Hard
// Topics: Array, Math, Sorting, Heap (Priority Queue), Number Theory, Euclidean Algorithm, Greatest Common Divisor
// This is a clean JavaScript implementation in LeetCode's function format.

var minOperations = function(nums, numsDivide) {
  const gcd=(a,b)=>b?gcd(b,a%b):a; let g=numsDivide.reduce((a,b)=>gcd(a,b),0);
  nums.sort((a,b)=>a-b);
  for(let i=0;i<nums.length;i++){if(g%nums[i]===0)return i;while(i+1<nums.length&&nums[i+1]===nums[i])i++;}
  return -1;
};
