// LeetCode 20: Valid Parentheses
// Difficulty: Easy
// Topics: String, Stack, Bracket Sequences
// This is a clean JavaScript implementation in LeetCode's function format.

var isValid = function(s) {
  const pairs = {')':'(', ']':'[', '}':'{'}; const stack = [];
  for (const ch of s) { if (ch in pairs) { if (stack.pop() !== pairs[ch]) return false; } else stack.push(ch); }
  return stack.length === 0;
};
