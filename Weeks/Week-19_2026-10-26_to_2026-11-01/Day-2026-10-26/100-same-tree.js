// LeetCode 100: Same Tree
// Difficulty: Easy
// Topics: Tree, Depth-First Search, Breadth-First Search, Binary Tree
// This is a clean JavaScript implementation in LeetCode's function format.

var isSameTree = function(p, q) {
  if(!p||!q) return p===q;
  return p.val===q.val&&isSameTree(p.left,q.left)&&isSameTree(p.right,q.right);
};
