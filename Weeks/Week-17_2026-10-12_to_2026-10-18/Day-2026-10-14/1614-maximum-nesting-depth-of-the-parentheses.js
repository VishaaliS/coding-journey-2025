// LeetCode 1614: Maximum Nesting Depth of the Parentheses
// Difficulty: Easy
// Topics: String, Stack, Bracket Sequences
// This is a clean JavaScript implementation in LeetCode's function format.

var maxDepth = function(s) {
  let depth = 0, best = 0; for (const c of s) { if (c === '(') best = Math.max(best, ++depth); else if (c === ')') depth--; } return best;
};
