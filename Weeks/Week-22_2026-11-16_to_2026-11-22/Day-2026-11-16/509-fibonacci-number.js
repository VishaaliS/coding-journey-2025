// LeetCode 509: Fibonacci Number
// Difficulty: Easy
// Topics: Math, Dynamic Programming, Recursion, Memoization
// This is a clean JavaScript implementation in LeetCode's function format.

var fib = function(n) {
  let a=0,b=1;for(let i=0;i<n;i++)[a,b]=[b,a+b];return a;
};
