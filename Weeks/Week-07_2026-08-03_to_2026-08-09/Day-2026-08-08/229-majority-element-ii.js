// LeetCode 229: Majority Element II
// Difficulty: Medium
// Topics: Array, Hash Table, Sorting, Counting, Boyer–Moore Majority Vote Algorithm
// This is a clean JavaScript implementation in LeetCode's function format.

var majorityElement = function(nums) {
  let a, b, ca = 0, cb = 0;
  for (const x of nums) {
    if (ca && x === a) ca++;
    else if (cb && x === b) cb++;
    else if (ca === 0) { a = x; ca = 1; }
    else if (cb === 0) { b = x; cb = 1; }
    else { ca--; cb--; }
  }
  const result = [];
  for (const [x, c] of [[a, ca], [b, cb]]) if (c && nums.filter(v => v === x).length > nums.length / 3) result.push(x);
  return result;
};
