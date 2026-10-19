// LeetCode 155: Min Stack
// Difficulty: Medium
// Topics: Stack, Design
// This is a clean JavaScript implementation in LeetCode's function format.

var MinStack = function() { this.values=[]; this.mins=[]; };
MinStack.prototype.push = function(val) { this.values.push(val); this.mins.push(Math.min(val,this.getMin()??val)); };
MinStack.prototype.pop = function() { this.values.pop(); this.mins.pop(); };
MinStack.prototype.top = function() { return this.values[this.values.length-1]; };
MinStack.prototype.getMin = function() { return this.mins[this.mins.length-1]; };
