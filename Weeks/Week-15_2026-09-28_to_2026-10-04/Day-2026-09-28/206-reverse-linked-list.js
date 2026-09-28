// LeetCode 206: Reverse Linked List
// Difficulty: Easy
// Topics: Linked List, Recursion
// This is a clean JavaScript implementation in LeetCode's function format.

var reverseList = function(head) {
  let prev=null, node=head; while(node){const next=node.next;node.next=prev;prev=node;node=next;} return prev;
};
