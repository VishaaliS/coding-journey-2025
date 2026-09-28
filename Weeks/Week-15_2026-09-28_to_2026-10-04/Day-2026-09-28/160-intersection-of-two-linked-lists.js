// LeetCode 160: Intersection of Two Linked Lists
// Difficulty: Easy
// Topics: Hash Table, Linked List, Two Pointers
// This is a clean JavaScript implementation in LeetCode's function format.

var getIntersectionNode = function(headA, headB) {
  let a=headA,b=headB; while(a!==b){a=a?a.next:headB;b=b?b.next:headA;} return a;
};
