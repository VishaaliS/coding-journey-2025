// LeetCode 365: Water and Jug Problem
// Difficulty: Medium
// Topics: Math, Depth-First Search, Breadth-First Search, Bézout's Lemma, Euclidean Algorithm, Greatest Common Divisor, Extended Euclidean Algorithm
// This is a clean JavaScript implementation in LeetCode's function format.

var canMeasureWater = function(x, y, target) {
  if(target>x+y)return false; const gcd=(a,b)=>b?gcd(b,a%b):a; return target===0||target%gcd(x,y)===0;
};
