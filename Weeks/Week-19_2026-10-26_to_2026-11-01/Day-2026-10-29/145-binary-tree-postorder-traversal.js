// LeetCode 145: Binary Tree Postorder Traversal
// Difficulty: Easy
// Topics: Stack, Tree, Depth-First Search, Binary Tree
// This is a clean JavaScript implementation in LeetCode's function format.

var postorderTraversal = function(root) {
  if(!root) return []; const out=[], stack=[root];
  while(stack.length){const n=stack.pop();out.push(n.val);if(n.left)stack.push(n.left);if(n.right)stack.push(n.right);}
  return out.reverse();
};
