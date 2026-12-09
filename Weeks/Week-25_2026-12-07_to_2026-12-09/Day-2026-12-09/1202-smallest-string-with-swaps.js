// LeetCode 1202: Smallest String With Swaps
// Difficulty: Medium
// Topics: Array, Hash Table, String, Depth-First Search, Breadth-First Search, Union-Find, Sorting
// This is a clean JavaScript implementation in LeetCode's function format.

var smallestStringWithSwaps = function(s, pairs) {
  const parent=Array.from({length:s.length},(_,i)=>i), find=x=>parent[x]===x?x:(parent[x]=find(parent[x]));
  for(const [a,b] of pairs){const ra=find(a),rb=find(b);if(ra!==rb)parent[ra]=rb;}
  const groups=new Map();
  for(let i=0;i<s.length;i++){const r=find(i);if(!groups.has(r))groups.set(r,[]);groups.get(r).push(s[i]);}
  for(const chars of groups.values())chars.sort().reverse();
  return [...s].map((_,i)=>groups.get(find(i)).pop()).join('');
};
