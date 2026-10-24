// LeetCode 94: Binary Tree Inorder Traversal
// Difficulty: Easy
// Topics: Stack, Tree, Depth-First Search, Binary Tree
// This is a clean JavaScript implementation in LeetCode's function format.

var inorderTraversal = function(root) {
  const out=[], stack=[]; let node=root;
  while(node||stack.length){while(node){stack.push(node);node=node.left;} node=stack.pop();out.push(node.val);node=node.right;}
  return out;
};
