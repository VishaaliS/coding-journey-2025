// LeetCode 7: Reverse Integer
// Difficulty: Medium
// Topics: Math
// This is a clean JavaScript implementation in LeetCode's function format.

var reverse = function(x) {
  const sign = Math.sign(x); let n = Math.abs(x), result = 0;
  while (n > 0) { result = result * 10 + n % 10; n = Math.floor(n / 10); }
  result *= sign;
  return result < -(2 ** 31) || result > 2 ** 31 - 1 ? 0 : result;
};
