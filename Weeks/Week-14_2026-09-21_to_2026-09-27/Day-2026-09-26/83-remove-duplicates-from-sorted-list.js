// LeetCode 83: Remove Duplicates from Sorted List
// Difficulty: Easy
// Topics: Linked List
// This is a clean JavaScript implementation in LeetCode's function format.

var deleteDuplicates = function(head) {
  let node=head; while(node&&node.next) { if(node.val===node.next.val) node.next=node.next.next; else node=node.next; } return head;
};
