// LeetCode 1720: Decode XORed Array
// Difficulty: Easy
// Topics: Array, Bit Manipulation
// This is a clean JavaScript implementation in LeetCode's function format.

var decode = function(encoded, first) {
  const result = [first];
  for (const value of encoded) result.push(result[result.length - 1] ^ value);
  return result;
};
