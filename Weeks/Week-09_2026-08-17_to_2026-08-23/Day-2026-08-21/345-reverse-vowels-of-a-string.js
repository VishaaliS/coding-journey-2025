// LeetCode 345: Reverse Vowels of a String
// Difficulty: Easy
// Topics: Two Pointers, String
// This is a clean JavaScript implementation in LeetCode's function format.

var reverseVowels = function(s) {
  const a = [...s], vowel = c => 'aeiouAEIOU'.includes(c); let l = 0, r = a.length - 1;
  while (l < r) { while (l < r && !vowel(a[l])) l++; while (l < r && !vowel(a[r])) r--; [a[l], a[r]] = [a[r], a[l]]; l++; r--; }
  return a.join('');
};
