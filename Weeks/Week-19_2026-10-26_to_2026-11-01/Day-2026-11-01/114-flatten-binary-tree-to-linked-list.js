// LeetCode 114: Flatten Binary Tree to Linked List
// Difficulty: Medium
// Topics: Linked List, Stack, Tree, Depth-First Search, Binary Tree
// This is a clean JavaScript implementation in LeetCode's function format.

var flatten = function(root) {
  if(!root) return; const stack=[root]; let prev=null;
  while(stack.length){const node=stack.pop();if(prev)prev.left=null,prev.right=node;if(node.right)stack.push(node.right);if(node.left)stack.push(node.left);prev=node;}
};
