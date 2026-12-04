// LeetCode 567: Permutation in String
// Difficulty: Medium
// Topics: Hash Table, Two Pointers, String, Sliding Window
// This is a clean JavaScript implementation in LeetCode's function format.

var checkInclusion = function(s1, s2) {
  if (s1.length > s2.length) return false;
  const a = new Array(26).fill(0), b = new Array(26).fill(0);
  for (let i = 0; i < s1.length; i++) { a[s1.charCodeAt(i)-97]++; b[s2.charCodeAt(i)-97]++; }
  const same = () => a.every((x,i) => x === b[i]); if (same()) return true;
  for (let i = s1.length; i < s2.length; i++) { b[s2.charCodeAt(i)-97]++; b[s2.charCodeAt(i-s1.length)-97]--; if (same()) return true; }
  return false;
};
