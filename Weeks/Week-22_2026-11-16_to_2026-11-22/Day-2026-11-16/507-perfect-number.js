// LeetCode 507: Perfect Number
// Difficulty: Easy
// Topics: Math
// This is a clean JavaScript implementation in LeetCode's function format.

var checkPerfectNumber = function(num) {
  if(num<=1)return false;let sum=1;
  for(let d=2;d*d<=num;d++)if(num%d===0){sum+=d;if(d*d!==num)sum+=num/d;}
  return sum===num;
};
