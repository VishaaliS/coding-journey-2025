// LeetCode 824: Goat Latin
// Difficulty: Easy
// Topics: String
// This is a clean JavaScript implementation in LeetCode's function format.

var toGoatLatin = function(sentence) {
  const vowels = new Set('aeiouAEIOU'), words = sentence.split(' ');
  return words.map((word,i) => (vowels.has(word[0]) ? word : word.slice(1) + word[0]) + 'ma' + 'a'.repeat(i+1)).join(' ');
};
