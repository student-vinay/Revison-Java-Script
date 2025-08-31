//minimum value?
// const arr = [1, 2, 3, 4, 5, 6, 7];
// const min = arr.reduce((x, acc) => (acc > x ? (acc = x) : acc), arr[0]);
// console.log(min);


// const arr = [1, 2, 3, 4, 5, 6, 7];
// const max = arr.reduce((x, acc) => (x > acc ? (acc = x) : acc), arr[0]);
// console.log(max);

// const nums = [1, 2, 3, 4, 5];
// const factorial = nums.reduce((acc, num) => acc * num, 1);
// console.log(factorial);


// const words = ["welcome", "to", "our", "platform"];
// // sen = words.join(" ");
// // console.log(sen);
// let sentence = words.reduce((w, acc) => w + " " + acc, "");
// console.log(sentence);

// const chars = ["a", "b", "a", "c", "b", "a", "b", "e"];
// const ans = chars.reduce((acc, ch) => {
//     acc[ch] = (acc[ch] || 0) + 1;
//     return acc;
// }, {});
// console.log(ans);

// const nested = [[1, 2], [3, 4], [5, 6]];
// const flat = nested.reduce((acc, arr) => acc.concat(arr),[]);
// console.log(flat);


// const numbers = [1, 2, 3, 4, 5];
// const evenSum = numbers.reduce((acc, n) => n % 2 === 0 ? acc + n : acc, 0);
// console.log(evenSum);