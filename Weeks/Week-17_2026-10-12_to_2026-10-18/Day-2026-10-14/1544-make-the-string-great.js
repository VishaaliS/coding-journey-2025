// LeetCode 1544: Make The String Great
// Difficulty: Easy
// Topics: String, Stack
// This is a clean JavaScript implementation in LeetCode's function format.

var makeGood = function(s) {
  const stack = []; for (const c of s) { const last = stack.at(-1); if (last && last !== c && last.toLowerCase() === c.toLowerCase()) stack.pop(); else stack.push(c); } return stack.join('');
};
