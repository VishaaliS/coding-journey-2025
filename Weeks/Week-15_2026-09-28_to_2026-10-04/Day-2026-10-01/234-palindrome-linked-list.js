// LeetCode 234: Palindrome Linked List
// Difficulty: Easy
// Topics: Linked List, Two Pointers, Stack, Recursion
// This is a clean JavaScript implementation in LeetCode's function format.

var isPalindrome = function(head) {
  const vals=[]; for(let node=head;node;node=node.next) vals.push(node.val);
  for(let l=0,r=vals.length-1;l<r;l++,r--) if(vals[l]!==vals[r]) return false;
  return true;
};
