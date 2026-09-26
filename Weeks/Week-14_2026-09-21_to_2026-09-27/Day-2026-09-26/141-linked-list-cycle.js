// LeetCode 141: Linked List Cycle
// Difficulty: Easy
// Topics: Hash Table, Linked List, Two Pointers, Floyd's Cycle Finding Algorithm
// This is a clean JavaScript implementation in LeetCode's function format.

var hasCycle = function(head) {
  let slow=head, fast=head; while(fast&&fast.next) { slow=slow.next; fast=fast.next.next; if(slow===fast) return true; } return false;
};
