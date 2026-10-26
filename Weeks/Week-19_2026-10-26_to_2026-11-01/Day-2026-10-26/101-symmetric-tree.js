// LeetCode 101: Symmetric Tree
// Difficulty: Easy
// Topics: Tree, Depth-First Search, Breadth-First Search, Binary Tree
// This is a clean JavaScript implementation in LeetCode's function format.

var isSymmetric = function(root) {
  const mirror=(a,b)=>!a||!b?a===b:a.val===b.val&&mirror(a.left,b.right)&&mirror(a.right,b.left);
  return !root||mirror(root.left,root.right);
};
