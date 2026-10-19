// LeetCode 150: Evaluate Reverse Polish Notation
// Difficulty: Medium
// Topics: Array, Math, Stack
// This is a clean JavaScript implementation in LeetCode's function format.

var evalRPN = function(tokens) {
  const stack=[]; for(const t of tokens){if(['+','-','*','/'].includes(t)){const b=stack.pop(),a=stack.pop();stack.push(t==='+'?a+b:t==='-'?a-b:t==='*'?a*b:Math.trunc(a/b));}else stack.push(Number(t));} return stack[0];
};
