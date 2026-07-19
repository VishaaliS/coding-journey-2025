// LeetCode 1528: Shuffle String
// Difficulty: Easy
// Topics: Array, String
// This is a clean JavaScript implementation in LeetCode's function format.

var restoreString = function(s, indices) {
  const answer = Array(s.length);
  for (let i = 0; i < s.length; i++) answer[indices[i]] = s[i];
  return answer.join('');
};
