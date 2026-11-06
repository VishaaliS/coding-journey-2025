// LeetCode 701: Insert into a Binary Search Tree
// Difficulty: Medium
// Topics: Tree, Binary Search Tree, Binary Tree
// This is a clean JavaScript implementation in LeetCode's function format.

var insertIntoBST = function(root, val) {
  if(!root) return new TreeNode(val);
  if(val<root.val) root.left=insertIntoBST(root.left,val); else root.right=insertIntoBST(root.right,val);
  return root;
};
