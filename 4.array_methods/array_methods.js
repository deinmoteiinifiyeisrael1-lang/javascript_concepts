/* */

const nums = [1, 2, 3, 4, 5];

// map → transform values (returns a new array)
const squares = nums.map(n => n * n);
console.log(squares); // [1, 4, 9, 16, 25]

// filter → keep only items that meet a condition
const evens = nums.filter(n => n % 2 === 0);
console.log(evens); // [2, 4]

// reduce → accumulate values into one result
const sum = nums.reduce((acc, curr) => acc + curr, 0);
console.log(sum); // 15

// forEach → loop through items (no return)
nums.forEach(n => console.log(n));
// 1 2 3 4 5
