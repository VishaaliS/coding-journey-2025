// LeetCode 1957: Delete Characters to Make Fancy String
// Difficulty: Easy
// Topics: String
// This is a clean JavaScript implementation in LeetCode's function format.

var makeFancyString = function(s) {
  const out=[]; for(const c of s) if(out.length<2 || out.at(-1)!==c || out.at(-2)!==c) out.push(c); return out.join('');
};
