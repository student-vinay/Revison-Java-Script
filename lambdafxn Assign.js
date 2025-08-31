//Question - 8?
// const leapyear = (year) => 
//      (year%4 === 0 && year % 100 !== 0 || year % 400 === 0);
// let ans = leapyear(2024);
// console.log(ans);


//Question - 4?
// const maximumof2 = (a, b) => (a > b ? a: b);
// console.log(maximumof2(7,4));


//Question - maximum of n num's?
// const maximumofn = (...rest) =>
//   rest.reduce((x, acc) => (acc < x ? x : acc), rest[0]);
// let ans = maximumofn(1, 4, 7, 8, 9, 11);
// console.log(ans);

//Question - 5?
//  const maximumofn = (...rest) =>
//   rest.reduce((x, acc) => (acc > x ? x : acc), rest[0]);
// let ans = maximumofn(1, 4, 7, 8, 9, 11);
// console.log(ans);


//Question - 1?
// const add = (a, b) => a + b;
// let ans = add(3, 4);
// console.log(ans);

//sum of n num.
// const sumofn = (...rest) => rest.reduce((a, b) => a + b, 0);
// console.log(sumofn(3,4,5,6,7,8,9));

//subtraction of two num.
// const subof2 = (a, b) => b - a;
// console.log(subof2(12, 21));

//sub of n num?
// const sumofn = (...rest) => rest.reduce((a, b) => a - b, rest[0]);
//  console.log(sumofn(3,4,5,6,7,8,9));


//Question - 3?
// const evenorodd = (a,b) => (a %2 === 0 ? a : b);
// console.log(evenorodd(7,8));


//Question - 2?
// const square = (x) => (x*x);
// console.log(square(5));

//Question - 6?
// const power = (base, expo) => base ** expo;
// console.log(power(4, 2));



//Question - 7?
// const toCelsius = (f) => (f - 32) * 5 / 9;
// console.log(toCelsius(98.6)); 


//Question - 9?
// const fact = (n) => (n <= 1 ? n:n * fact(n - 1));
// console.log(fact(5));


// Question - 10? 
// const str = "hello";
// const arr = str.split("");
// console.log(arr);
// const ans = arr.reverse();
// console.log(ans);
// const newstr = arr.join("");
// console.log(newstr);


// Q - reverse i love india?
// const str = "I love india";
// const arr = str.split(" ");
// console.log(arr);
// arr.reverse();
// console.log(arr);
// const ans = arr.map((x) => x.split("").reverse().join("")).join(" ");
// console.log(ans);


// const str = "madam";
// const temp = str;
// const ans = str.split("").reverse().join("") === temp;
// ans === true ? console.log("yes") : console.log("no");


//Question - 12?
// const num = -5;
// const posnum = Math.abs(num);
// console.log(num);
// console.log(posnum);

 

//Question - 17?
// const isUpperCase = (x) => x === x.toUpperCase();
// const ans = isUpperCase("HELLO");
// console.log(ans);



// Question - 21? 
// const multiplyof2 = (a, b) => a * b;
// let ans = multiplyof2(6,7);
// console.log(ans);

// Question - 22? 
// const multiplyof2 = (a, b) => b - a;
// let ans = multiplyof2(6,7);
// console.log(ans);

//Question - 24?
// const cubeofnum = (x) => x*x*x;
// let ans = cubeofnum(5);
// console.log(ans);


//Question - 14?
// const lengthofstr = str => str.length;
// console.log(lengthofstr("Vinay Badoliya"));


//Question  - 19?
// const num = (x) => x > 0 ? "positive" : x < 0 ? "negetive" : "zero";
// console.log(num(0));


// Question - 13? 
// const divisible5 = (x) => x%5 === 0 ? true : false;
// console.log(divisible5(29)); 


//Question - 15?
// const simpleInterest = (P, R, T) => P * R * T /100;
// console.log(simpleInterest(100000, 5, 2));

//Question - 16? 
// const kmtomile = (km) => km * 0.621371;
// console.log(kmtomile(100));

//Question - 18?
// const lastDigit = (n) => Math.abs(n % 10);
// console.log(lastDigit(1234)); 


// Question - 20? 
// const areaOfCircle = (r) => Math.PI * r * r;
// console.log(areaOfCircle(10));


//Question - 23?
// const isPrime = (n) => {
//     if(n <= 1) return false;
//     for(let i = 2; i < n; i++){
//         if(n % i === 0) return false;
//     }
//     return true;
// };
// console.log(isPrime(5));
// console.log(isPrime(14));




//Question - 25?
// const toFahrenheit = (c) => (c * 9 / 5) + 32;
// console.log(toFahrenheit(40));


//Question - 26?
// const perimeter = (length, breadth) => 2 * (length + breadth);
// console.log(perimeter(10, 20));


//Question - 27?
// const circlePerimeter = (r) => 2 * Math.PI * r;
// console.log(circlePerimeter(7));


//Question - 28?
// const square = (n) => n*n;
// console.log(square(100));

//Question - 31?
// const squareRoot = (num) => Math.sqrt(num);
// console.log(squareRoot(25));

//Question - 32?
// const compoundInterest = (P, R, T) => P * Math.pow((1 + R / 100), T) - P;
// console.log(compoundInterest(1000, 5, 2));


//Question - 33?
// const remainder = (a, b) => a % b;
// console.log(remainder(10, 3));


//Question - 34?
// const isVowelOrConsonant = (ch) => {
//   const c = ch.toLowerCase();
//   return 'aeiou'.includes(c) ? 'Vowel' : 'Consonant';
// };
// console.log(isVowelOrConsonant('A'));


//Question - 35?
// const getAscii = (ch) => ch.charCodeAt(0);
// console.log(getAscii('A'));


//Question - 36?
// const isCenturyYear = (year) => year % 100 === 0;
// console.log(isCenturyYear(1900));


//Question - 37?
// const isEqual = (a, b) => a === b;
// console.log(isEqual(10, 10));


//Question - 38?
// const findPercentage = (percent, total) => (percent / 100) * total;
// console.log(findPercentage(20, 150));


// Question - 39?
// const nextEven = (num) => num % 2 === 0 ? num + 2 : num + 1;
// console.log(nextEven(4));


//Question - 40?
// const nextOdd = (num) => num % 2 === 0 ? num + 1 : num + 2;
// console.log(nextOdd(4));



//Question - 47?
// const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
// console.log(gcd(48, 18));


//Question - 48?
// const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
// const lcm = (a, b) => (a * b) / gcd(a, b);


//Question - 49?
// const isArmstrong = (num) => {
//   const digits = num.toString().split('');
//   const power = digits.length;
//   const sum = digits.reduce((acc, d) => acc + Math.pow(+d, power), 0);
//   return sum === num;
// };
// console.log(isArmstrong(153));


//Question - 50?
// const convertTime = (hours) => ({
//   minutes: hours * 60,
//   seconds: hours * 3600
// });
// console.log(convertTime(2)); 


//Question - 52?
// const isPerfectCube = (num) => Number.isInteger(Math.cbrt(num));
// console.log(isPerfectCube(27));


//Question - 55?
// const nextPrime = (n) => {
//   const isPrime = (x) => {
//     if (x < 2) return false;
//     for (let i = 2; i <= Math.sqrt(x); i++) {
//       if (x % i === 0) return false;
//     }
//     return true;
//   };

//   let next = n + 1;
//   while (!isPrime(next)) next++;
//   return next;
// };
// console.log(nextPrime(10)); 



//Question - 56?
// const isSumGreater = (a, b, c) => (a + b) > c;
// console.log(isSumGreater(5, 10, 12));


//Question - 61?
// const factorial = (n) => n <= 1 ? 1 : n * factorial(n - 1);
// console.log(factorial(5));


//Question - 62?
// const isPerfectSquare = (x) => Number.isInteger(Math.sqrt(x));
// const isFibonacci = (n) => isPerfectSquare(5 * n * n + 4) || isPerfectSquare(5 * n * n - 4);
// console.log(isFibonacci(21));


//Question - 67?
// const getRandom = (min, max) => Math.random() * (max - min) + min;
// console.log(getRandom(10, 20)); 


//Question - 77?
// const getAscii = (char) => char.charCodeAt(0);
// console.log(getAscii('A'));


//Question - 78?
// const toUpper = (ch) => String.fromCharCode(ch.charCodeAt(0) - 32);
// console.log(toUpper('a'));


//Question - 79?
// const toLower = (ch) => String.fromCharCode(ch.charCodeAt(0) + 32);
// console.log(toLower('A'));


//Question - 80?
// const countWords = (sentence) => sentence.trim().split(/\s+/).length;
// console.log(countWords("Hello world!"));



//Question - 75?
// const reverseString = (str) => {
//   let rev = '';
//   for (let i = str.length - 1; i >= 0; i--) {
//     rev += str[i];
//   }
//   return rev;
// };
// console.log(reverseString("hello")); 


//Question - 76?
// const areAnagrams = (str1, str2) => {
//   const format = str => str.toLowerCase().split('').sort().join('');
//   return format(str1) === format(str2);
// };
// console.log(areAnagrams("listen", "silent"));

// function outer(){
//         let  a = 11;

//     function inner(){
//         let  a = 11;
//          ++a;
//         console.log(a);
//     }
//     return inner;
// }
// let c = outer();
// c();


// function outer() {
//     let count = 0; // outer ka local variable

//     function inner() {
//         count++; // inner function outer ke variable ko access kar raha hai
//         console.log(count);
//     }

//     return inner; // inner function return kar diya
// }

// let counter = outer(); // outer() call hua, counter me inner function aa gaya

// counter(); // 1
// counter(); // 2
// counter(); // 3



// var age = 21;
// age  = 22;
// console.log(age);