// LeetCode 71: Simplify Path
// Difficulty: Medium
// Topics: String, Stack
// This is a clean JavaScript implementation in LeetCode's function format.

var simplifyPath = function(path) {
  const stack = [];
  for (const part of path.split('/')) { if (!part || part === '.') continue; if (part === '..') stack.pop(); else stack.push(part); }
  return '/' + stack.join('/');
};
