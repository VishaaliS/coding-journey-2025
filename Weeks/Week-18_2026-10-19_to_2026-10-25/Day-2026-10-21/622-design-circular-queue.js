// LeetCode 622: Design Circular Queue
// Difficulty: Medium
// Topics: Array, Linked List, Design, Queue
// This is a clean JavaScript implementation in LeetCode's function format.

var MyCircularQueue = function(k) { this.data=Array(k);this.head=0;this.size=0;this.capacity=k; };
MyCircularQueue.prototype.enQueue = function(value) { if(this.isFull())return false;this.data[(this.head+this.size)%this.capacity]=value;this.size++;return true; };
MyCircularQueue.prototype.deQueue = function() { if(this.isEmpty())return false;this.head=(this.head+1)%this.capacity;this.size--;return true; };
MyCircularQueue.prototype.Front = function() { return this.isEmpty()?-1:this.data[this.head]; };
MyCircularQueue.prototype.Rear = function() { return this.isEmpty()?-1:this.data[(this.head+this.size-1)%this.capacity]; };
MyCircularQueue.prototype.isEmpty = function() { return this.size===0; };
MyCircularQueue.prototype.isFull = function() { return this.size===this.capacity; };
