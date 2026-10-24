// LeetCode 3561: Resulting String After Adjacent Removals
// Difficulty: Medium
// Topics: String, Stack, Simulation
// This is a clean JavaScript implementation in LeetCode's function format.

var resultingString = function(s) {
  const stack=[];
  for(const c of s) {
    const p=stack.at(-1);
    if(p && (Math.abs(p.charCodeAt(0)-c.charCodeAt(0))===1 || Math.abs(p.charCodeAt(0)-c.charCodeAt(0))===25)) stack.pop();
    else stack.push(c);
  }
  return stack.join('');
};
