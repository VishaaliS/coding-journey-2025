// LeetCode 933: Number of Recent Calls
// Difficulty: Easy
// Topics: Design, Queue, Data Stream
// This is a clean JavaScript implementation in LeetCode's function format.

var RecentCounter = function() { this.times=[]; this.head=0; };
RecentCounter.prototype.ping = function(t) { this.times.push(t); while(this.times[this.head]<t-3000)this.head++; return this.times.length-this.head; };
