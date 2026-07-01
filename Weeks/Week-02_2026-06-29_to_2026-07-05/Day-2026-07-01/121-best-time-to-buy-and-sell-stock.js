// LeetCode 121: Best Time to Buy and Sell Stock
// Difficulty: Easy
// Topics: Array, Dynamic Programming
// This is a clean JavaScript implementation in LeetCode's function format.

var maxProfit = function(prices) {
  let minPrice = Infinity, best = 0;
  for (const price of prices) { minPrice = Math.min(minPrice, price); best = Math.max(best, price - minPrice); }
  return best;
};
