// LeetCode 859: Buddy Strings
// Difficulty: Easy
// Topics: Hash Table, String
// This is a clean JavaScript implementation in LeetCode's function format.

var buddyStrings = function(s, goal) {
  if (s.length !== goal.length) return false;
  if (s === goal) return new Set(s).size < s.length;
  const diff = []; for (let i=0;i<s.length;i++) if(s[i]!==goal[i]) diff.push(i);
  return diff.length === 2 && s[diff[0]] === goal[diff[1]] && s[diff[1]] === goal[diff[0]];
};
