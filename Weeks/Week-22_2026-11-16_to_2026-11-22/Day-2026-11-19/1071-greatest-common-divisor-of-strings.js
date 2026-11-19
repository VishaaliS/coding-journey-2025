// LeetCode 1071: Greatest Common Divisor of Strings
// Difficulty: Easy
// Topics: Math, String, Euclidean Algorithm, Greatest Common Divisor
// This is a clean JavaScript implementation in LeetCode's function format.

var gcdOfStrings = function(str1, str2) {
  if (str1 + str2 !== str2 + str1) return '';
  const gcd = (a,b) => b ? gcd(b,a%b) : a;
  return str1.slice(0, gcd(str1.length, str2.length));
};
