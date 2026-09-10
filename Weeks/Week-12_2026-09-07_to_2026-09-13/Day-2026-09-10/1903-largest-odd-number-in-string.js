// LeetCode 1903: Largest Odd Number in String
// Difficulty: Easy
// Topics: Math, String, Greedy
// This is a clean JavaScript implementation in LeetCode's function format.

var largestOddNumber = function(num) {
  for(let i=num.length-1;i>=0;i--) if(Number(num[i])%2) return num.slice(0,i+1);
  return '';
};
