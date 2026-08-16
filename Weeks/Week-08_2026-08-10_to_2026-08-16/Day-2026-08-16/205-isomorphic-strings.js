// LeetCode 205: Isomorphic Strings
// Difficulty: Easy
// Topics: Hash Table, String
// This is a clean JavaScript implementation in LeetCode's function format.

var isIsomorphic = function(s, t) {
  if (s.length !== t.length) return false;
  const a = new Map(), b = new Map();
  for (let i = 0; i < s.length; i++) { if ((a.has(s[i]) && a.get(s[i]) !== t[i]) || (b.has(t[i]) && b.get(t[i]) !== s[i])) return false; a.set(s[i], t[i]); b.set(t[i], s[i]); }
  return true;
};
