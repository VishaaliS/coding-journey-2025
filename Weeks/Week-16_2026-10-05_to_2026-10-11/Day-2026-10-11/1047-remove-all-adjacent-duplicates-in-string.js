// LeetCode 1047: Remove All Adjacent Duplicates In String
// Difficulty: Easy
// Topics: String, Stack
// This is a clean JavaScript implementation in LeetCode's function format.

var removeDuplicates = function(s) {
  const stack = []; for (const c of s) { if (stack.at(-1) === c) stack.pop(); else stack.push(c); } return stack.join('');
};
