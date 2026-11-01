// LeetCode 102: Binary Tree Level Order Traversal
// Difficulty: Medium
// Topics: Tree, Breadth-First Search, Binary Tree
// This is a clean JavaScript implementation in LeetCode's function format.

var levelOrder = function(root) {
  if(!root) return []; const out=[], queue=[root];
  for(let i=0;i<queue.length;){const end=queue.length,level=[];while(i<end){const n=queue[i++];level.push(n.val);if(n.left)queue.push(n.left);if(n.right)queue.push(n.right);}out.push(level);}
  return out;
};
