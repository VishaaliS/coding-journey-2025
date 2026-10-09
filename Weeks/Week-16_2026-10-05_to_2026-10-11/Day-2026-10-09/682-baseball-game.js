// LeetCode 682: Baseball Game
// Difficulty: Easy
// Topics: Array, Stack, Simulation
// This is a clean JavaScript implementation in LeetCode's function format.

var calPoints = function(ops) {
  const stack=[];
  for(const op of ops){if(op==='+')stack.push(stack.at(-1)+stack.at(-2));else if(op==='D')stack.push(2*stack.at(-1));else if(op==='C')stack.pop();else stack.push(Number(op));}
  return stack.reduce((a,b)=>a+b,0);
};
