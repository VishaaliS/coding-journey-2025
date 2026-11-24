// LeetCode 1250: Check If It Is a Good Array
// Difficulty: Hard
// Topics: Array, Math, Number Theory, Bézout's Lemma, Euclidean Algorithm, Greatest Common Divisor, Extended Euclidean Algorithm
// This is a clean JavaScript implementation in LeetCode's function format.

var isGoodArray = function(nums) {
  const gcd=(a,b)=>b?gcd(b,a%b):a; return nums.reduce((g,x)=>gcd(g,x),0)===1;
};
