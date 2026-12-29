// config/personal.js: the numbers that come from my roll number (FA24-BCS-112)
const N = 12;               // last two digits of the roll number
const P = (N % 5) + 8;      // 10   -> number of products in the database
const Q = (N % 5) + 3;      // 5    -> largest quantity of one product in a cart
const T = N * 100;          // 1200 -> shipping is free from this amount (Rs.)

module.exports = { N, P, Q, T };
