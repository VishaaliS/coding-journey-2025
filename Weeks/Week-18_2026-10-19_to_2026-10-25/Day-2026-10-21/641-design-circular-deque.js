// LeetCode 641: Design Circular Deque
// Difficulty: Medium
// Topics: Array, Linked List, Design, Queue
// This is a clean JavaScript implementation in LeetCode's function format.

var MyCircularDeque = function(k) { this.data=Array(k);this.head=0;this.size=0;this.cap=k; };
MyCircularDeque.prototype.insertFront = function(v) { if(this.isFull())return false;this.head=(this.head-1+this.cap)%this.cap;this.data[this.head]=v;this.size++;return true; };
MyCircularDeque.prototype.insertLast = function(v) { if(this.isFull())return false;this.data[(this.head+this.size)%this.cap]=v;this.size++;return true; };
MyCircularDeque.prototype.deleteFront = function() { if(this.isEmpty())return false;this.head=(this.head+1)%this.cap;this.size--;return true; };
MyCircularDeque.prototype.deleteLast = function() { if(this.isEmpty())return false;this.size--;return true; };
MyCircularDeque.prototype.getFront = function() { return this.isEmpty()?-1:this.data[this.head]; };
MyCircularDeque.prototype.getRear = function() { return this.isEmpty()?-1:this.data[(this.head+this.size-1)%this.cap]; };
MyCircularDeque.prototype.isEmpty = function() { return this.size===0; };
MyCircularDeque.prototype.isFull = function() { return this.size===this.cap; };
