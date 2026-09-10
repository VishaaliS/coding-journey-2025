// LeetCode 1790: Check if One String Swap Can Make Strings Equal
// Difficulty: Easy
// Topics: Hash Table, String, Counting
// This is a clean JavaScript implementation in LeetCode's function format.

var areAlmostEqual = function(s1, s2) {
  const diff=[]; for(let i=0;i<s1.length;i++) if(s1[i]!==s2[i]) diff.push(i);
  return diff.length===0 || (diff.length===2 && s1[diff[0]]===s2[diff[1]] && s1[diff[1]]===s2[diff[0]]);
};
