// LeetCode 232: Implement Queue using Stacks
// Difficulty: Easy
// Topics: Stack, Design, Queue
// This is a clean JavaScript implementation in LeetCode's function format.

var MyQueue = function() { this.input=[]; this.output=[]; };
MyQueue.prototype.push = function(x) { this.input.push(x); };
MyQueue.prototype.transfer = function() { if(!this.output.length) while(this.input.length) this.output.push(this.input.pop()); };
MyQueue.prototype.pop = function() { this.transfer(); return this.output.pop(); };
MyQueue.prototype.peek = function() { this.transfer(); return this.output[this.output.length-1]; };
MyQueue.prototype.empty = function() { return !this.input.length&&!this.output.length; };
