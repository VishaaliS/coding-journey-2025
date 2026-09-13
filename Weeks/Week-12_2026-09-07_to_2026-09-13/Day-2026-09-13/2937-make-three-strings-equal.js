// LeetCode 2937: Make Three Strings Equal
// Difficulty: Easy
// Topics: String
// This is a clean JavaScript implementation in LeetCode's function format.

var findMinimumOperations = function(s1, s2, s3) {
  let i=0; while(i<s1.length&&i<s2.length&&i<s3.length&&s1[i]===s2[i]&&s1[i]===s3[i]) i++;
  if(i===0) return -1;
  return s1.length+s2.length+s3.length-3*i;
};
