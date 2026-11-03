// LeetCode 236: Lowest Common Ancestor of a Binary Tree
// Difficulty: Medium
// Topics: Tree, Depth-First Search, Binary Tree, Binary Lifting, Lowest Common Ancestor
// This is a clean JavaScript implementation in LeetCode's function format.

var lowestCommonAncestor = function(root, p, q) {
  if(!root||root===p||root===q) return root;
  const left=lowestCommonAncestor(root.left,p,q), right=lowestCommonAncestor(root.right,p,q);
  return left&&right?root:left||right;
};
