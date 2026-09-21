// LeetCode 443: String Compression
// Difficulty: Medium
// Topics: Two Pointers, String
// This is a clean JavaScript implementation in LeetCode's function format.

var compress = function(chars) {
  let read = 0, write = 0;
  while (read < chars.length) {
    const ch = chars[read]; let end = read;
    while (end < chars.length && chars[end] === ch) end++;
    chars[write++] = ch;
    const count = end - read;
    if (count > 1) for (const digit of String(count)) chars[write++] = digit;
    read = end;
  }
  return write;
};
