// LeetCode 1704: Determine if String Halves Are Alike
// Difficulty: Easy
// Topics: String, Counting
// This is a clean JavaScript implementation in LeetCode's function format.

var halvesAreAlike = function(s) {
  const vowels = new Set('aeiouAEIOU'); let score = 0, n = s.length / 2;
  for (let i=0;i<s.length;i++) if(vowels.has(s[i])) score += i<n ? 1 : -1;
  return score === 0;
};
