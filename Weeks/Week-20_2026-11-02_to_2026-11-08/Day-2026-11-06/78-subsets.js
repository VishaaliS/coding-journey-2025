// LeetCode 78: Subsets
// Difficulty: Medium
// Topics: Array, Backtracking, Bit Manipulation
// This is a clean JavaScript implementation in LeetCode's function format.

var subsets = function(nums) {
  const result = [], path = [];
  const dfs = start => {
    result.push(path.slice());
    for (let i = start; i < nums.length; i++) {
      path.push(nums[i]); dfs(i + 1); path.pop();
    }
  };
  dfs(0);
  return result;
};
