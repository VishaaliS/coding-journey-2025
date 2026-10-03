// LeetCode 19: Remove Nth Node From End of List
// Difficulty: Medium
// Topics: Linked List, Two Pointers
// This is a clean JavaScript implementation in LeetCode's function format.

var removeNthFromEnd = function(head, n) {
  const dummy = new ListNode(0, head); let fast = dummy, slow = dummy;
  for (let i=0;i<n;i++) fast = fast.next;
  while (fast.next) { fast=fast.next; slow=slow.next; }
  slow.next=slow.next.next; return dummy.next;
};
