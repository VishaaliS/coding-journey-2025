// LeetCode 144: Binary Tree Preorder Traversal
// Difficulty: Easy
// Topics: Stack, Tree, Depth-First Search, Binary Tree
// This is a clean JavaScript implementation in LeetCode's function format.

var preorderTraversal = function(root) {
  if(!root) return []; const out=[], stack=[root];
  while(stack.length){const n=stack.pop();out.push(n.val);if(n.right)stack.push(n.right);if(n.left)stack.push(n.left);}
  return out;
};
