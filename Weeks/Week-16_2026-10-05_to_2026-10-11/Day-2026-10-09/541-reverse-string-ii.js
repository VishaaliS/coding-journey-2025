// LeetCode 541: Reverse String II
// Difficulty: Easy
// Topics: Two Pointers, String
// This is a clean JavaScript implementation in LeetCode's function format.

var reverseStr = function(s, k) {
  const a = [...s];
  for (let start = 0; start < a.length; start += 2 * k) { let l = start, r = Math.min(start + k - 1, a.length - 1); while (l < r) [a[l++], a[r--]] = [a[r], a[l]]; }
  return a.join('');
};
