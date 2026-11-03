// LeetCode 235: Lowest Common Ancestor of a Binary Search Tree
// Difficulty: Medium
// Topics: Tree, Depth-First Search, Binary Search Tree, Binary Tree, Binary Lifting, Lowest Common Ancestor
// This is a clean JavaScript implementation in LeetCode's function format.

var lowestCommonAncestor = function(root, p, q) {
  let node=root; while(node){if(p.val<node.val&&q.val<node.val)node=node.left;else if(p.val>node.val&&q.val>node.val)node=node.right;else return node;} return null;
};
