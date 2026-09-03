// LeetCode 844: Backspace String Compare
// Difficulty: Easy
// Topics: Two Pointers, String, Stack, Simulation
// This is a clean JavaScript implementation in LeetCode's function format.

var backspaceCompare = function(s, t) {
  const build = str => { const stack = []; for (const c of str) { if (c === '#') stack.pop(); else stack.push(c); } return stack.join(''); };
  return build(s) === build(t);
};
