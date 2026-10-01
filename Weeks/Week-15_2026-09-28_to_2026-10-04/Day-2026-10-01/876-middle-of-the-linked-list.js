// LeetCode 876: Middle of the Linked List
// Difficulty: Easy
// Topics: Linked List, Two Pointers
// This is a clean JavaScript implementation in LeetCode's function format.

var middleNode = function(head) {
  let slow=head,fast=head; while(fast&&fast.next){slow=slow.next;fast=fast.next.next;} return slow;
};
