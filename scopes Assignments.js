// Question - 1? 
// console.log(typeof test);  
// var test = function() { 
// return 5; 
// };

// Question - 2?
// let x = 5;
// function scopeTest() {
//   console.log(x);
//   var x = 10;
// }
// scopeTest();


 // Question - 3?
//  function createIncrementer() {
//   let count = 0;
//   return function() {
//     return ++count;
//   };
// }
// let increment = createIncrementer();
// console.log(increment());
// console.log(increment());


//Question - 4?
// console.log(foo);
// var foo = 10;


// Question - 5?
// function blockScope() {
//   let x = 10;
//   if (true) {
//     let x = 20;
//     console.log(x);
//   }
//   console.log(x);
// }
// blockScope();


// Question - 6?
// function outer() {
//   var outerVar = "outer";
//   return function inner() {
//     console.log(outerVar);
//   };
// }
// var innerFunc = outer();
// innerFunc();


// Question - 7?
// let a = 10;
// function shadow() {
//   let a = 5;
//   console.log(a);
// }
// shadow();
// console.log(a);



// Question - 8?
// function outerFunc() {
//   let count = 0;
//   return {
//     increment: function() {
//       count++;
//       console.log(count);
//     },
//     decrement: function() {
//       count--;
//       console.log(count);
//     }
//   };
// }

// let counter = outerFunc();
// counter.increment();
// counter.decrement();


// Question - 9?
// function outerFunc() {
//   let x = 10;
//   function innerFunc() {
//     console.log(x);
//   }
//   return innerFunc;
// }
// let result = outerFunc();
// result();


// Question - 10?
// function hoistingTest() {
//   console.log(x);
//   var x = 10;
// }
// hoistingTest();


// Question - 11?
// function add(a = 5, b = a * 2) {
//   return a + b;
// }
// console.log(add(3));
// console.log(add());



// Question - 12?
// function createCounter() {
//   let count = 0;
//   return function() {
//     return ++count;
//   };
// }
// const counter = createCounter();
// console.log(counter());
// console.log(counter());


//Questions - 13?
// function testHoist(){
//     console.log(foo);
//     var foo = 10;
// }
// testHoist();


//Question - 14?
// (function(){
//     var x = 5;
// })();
// console.log(x);


//Question - 15?
// function multiplierFactory(factor){
//     return function(num){
//         return num*factor;
//     };
// }
// let double = multiplierFactory(2);
// console.log(double(4));


//Question - 16?
// let x = 5;
// function checkScope(){
//     let x = 10;
//     console.log(x);
// }
// checkScope();
// console.log(x);



//Question - 17?
// function hoistParam(param) {
//   console.log(param);
//   var param = 20;
// }
// hoistParam(10);


//Question - 18?
// let x = 1;
// function outer() {
//   let x = 2;
//   function inner() {
//     console.log(x);
//   }
//   inner();
// }
// outer();


//Question - 19?
// function testArgs(a, b, c) {
//   console.log(arguments[0], arguments[1], arguments[2]);
// }
// testArgs(1, 2);



//Question - 20?
// let x = 5;
// {
//   let x = 10;
//   console.log(x);
// }
// console.log(x);


//Question - 21?
// function outer() {
//   let a = 1;
//   function inner() {
//     console.log(a);
//   }
//   return inner;
// }
// let result = outer();
// result();


//Question - 22?
// console.log(typeof foo);
// var foo = function() {
//   return 5;
// };



//Question - 23?
// function hoistFunc() {
//   console.log(foo());
//   function foo() {
//     return 10;
//   }
// }
// hoistFunc();


//Question - 24?
// function createFunction() {
//   let count = 0;
//   return function() {
//     return ++count;
//   };
// }

// const increment = createFunction();
// console.log(increment());
// console.log(increment());


//Question - 24?
// function createFunction(){
//     let count  = 0;
//     return function(){
//         return ++ count;
//     };
// }
// const increment = createFunction();
// console.log(increment());
// console.log(increment());


//Question -25?
// let x = 10;
// function checkScope(){
//     let x = 20;
//     console.log(x);
// }
// checkScope();
// console.log(x);


//Question -26?
// (function() {
//   var x = 5;
// })();
// console.log(x);

//Question -27?
// function outerFunction(){
//     var outerVar = "I'm outer";
//     return function innerFunction(){
//         console.log(outerVar);
//     };
// }
// outerFunction()();


//Question -28?
// console.log(typeof func);
// varfunc = function(){
//     return 5;
// };


//Question -29?
// let x = 10;
// if (true) {
//   let x = 20;
//   console.log(x);
// }
// console.log(x);


//Questions:- 30?
// function counter(){
//     let count = 0;
//     return function(){
//         return ++count;
//     };
// }
// const increament = counter();
// console.log(increament());
// console.log(increament());


//Questions:- 31?
// function testHoisting(param){
//     console.log(param);
//     var param = 20;
// }
// testHoisting(10);


//Questions:- 32?
// let a = 1;
// function outer(){
//     let a = 2;
//     function inner(){
//         console.log(a);

//     }
//     inner();
// }
// outer();



//Questions:- 33?
// function createCounter() {
//   let count = 0;
//   return {
//     increment: function() {
//       count++;
//       console.log(count);
//     },
//     decrement: function() {
//       count--;
//       console.log(count);
//     }
//   };
// }

// const counter = createCounter();
// counter.increment();
// counter.decrement();


//Questions:- 34?
// let a = 1;
// function outerFunc() {
//   let a = 2;
//   return function() {
//     console.log(a);
//   };
// }
// let result = outerFunc();
// result();


//Questions:- 35?
// console.log(test());
// function test() {
//   return 5;
// }


//Questions:- 36?
// function createMultiplier(multiplier) {
//   return function(num) {
//     return num * multiplier;
//   };
// }

// let double = createMultiplier(2);
// console.log(double(4));


//Questions:- 37?
// var x = 10;
// if (true) {
//   let x = 20;
//   console.log(x);
// }
// console.log(x);

//Questions:- 38?
// function createCounter() {
//   let count = 0;
//   return function() {
//     return ++count;
//   };
// }

// let counter = createCounter();
// console.log(counter());
// console.log(counter());


//Questions:- 39?
// console.log(typeof func);
// var func = function() {
//   return 10;
// };


//Questions:- 40?
// function scopeTest() {
//   console.log(x);
//   var x = 10;
// }
// scopeTest();

//Questions:- 41?
// function multiplierFactory(factor) {
//   return function(num) {
//     return num * factor;
//   };
// }
// let double = multiplierFactory(2);
// console.log(double(5));



//Questions:- 42?
// let x = 10;
// function outerFunc() {
//   console.log(x);
// }
// function test() {
//   let x = 20


//   outerFunc();
// }
// test();


//Questions:- 43?
// console.log(a);
// let a = 10;


//Questions:- 44?
// function outer() {
//   console.log(a);
//   var a = 10;
//   function inner() {
//     console.log(a);
//     var a = 20;
//   }
//   inner();
// }
// outer();

//Questions:- 45?
// let count = 0;
// function counter() {
//   count++;
//   return count;
// }

// let c1 = counter;
// let c2 = counter;

// console.log(c1());
// console.log(c2());
// console.log(c1());


//Questions:- 46?
// for (var i =0; i < 3; i++){
//   for(let i = 0; i < 2; i++){
//     console.log("inner", i);
//   }
// }
// console.log("outer", i);


//Questions:- 47?
// function outer(){
//   let a = 1;
//   return function inner(){
//     return a++;
//   };
// }
// const x = outer();
// console.log(x()); 
// console.log(x()); 
// console.log(a); 


//Questions:- 48?
// var x = 10;
// let x = 20;
// console.log(x);

//Questions:- 49?
// function outer() {
//   var x = 10;
//   if (true) {
//     let x = 20;
//     console.log(x);
//   }
//   console.log(x);
// }
// outer();

//Questions:- 50?
// const obj = { a: 10 };
// obj.a = 20;
// obj = { a: 30 };
// console.log(obj.a);


//Questions:- 51?
// for (let i = 0; i < 3; i++) {
//   (function() {
//     console.log(i);
//   })();
// }

//Questions:- 52?
// function test(){
//   console.log(foo);
//   var foo = 10;
//   function foo(){}
//     console.log(foo);
  
// }
// test();



//Questions:- 53?
// var x = 5;
// function scopeCheak(){
//   console.log(x);
//   var x = 10;
//   console.log(x);
// }
// scopeCheak();


//Questions:- 54?
// function counter(){
//   counter.count = (counter.count || 0) + 1;
//   return counter.count;
// }
// console.log(counter());
// console.log(counter());

//Questions:- 55?
// let x = 10;
// {
//   let x = 20;
//   var y = 30;
// }
// console.log(x);
// console.log(y);



//Questions:- 56?
// console.log(func());
// var func = function(){
//     return 10;
// };


//Questions:- 57?
// const a = 5;
// {
//   const a = 10;
//   console.log(a);
// }
// console.log(a);



//Questions:- 58?
// (function() {
//   console.log(a);
//   var a = 10;
// })();

//Questions:- 59?
// function outer() {
//   let counter = 0;
//   return function increment() {
//     counter++;
//     return counter;
//   };
// }

// let increment1 = outer();
// let increment2 = outer();
// console.log(increment1());
// console.log(increment2());
// console.log(increment1());



//Questions:- 60?
// for (var i = 0; i < 3; i++) {
//   let j = i;
//   console.log(j);
// }
// console.log(i);


//Questions:- 61?
// let a = 5;
// function test() {
//   var a = 10;
//   console.log(a);
// }
// test();
// console.log(a);


//Questions:- 62?
// function testScope() {
//   console.log(x);
//   var x = 10;
//   console.log(x);
// }
// testScope();


//Questions:- 63?
// var a = 10;
// function testVar() {
//   var a = 20;
//   console.log(a);
// }
// testVar();
// console.log(a);


//Questions:- 64?
// function outerFunc() {
//   var x = 10;
//   function innerFunc() {
//     console.log(x);
//   }
//   innerFunc();
// }
// outerFunc();


//Questions:- 65?
// let a = 5;
// {
//   let a = 10;
//   console.log(a);
// }
// console.log(a);


//Questions:- 66?
// function outerFunc() {
//   let count = 0;
//   return {
//     increment: function() {
//       count++;
//       return count;
//     },
//     decrement: function() {
//       count--;
//       return count;
//     }
//   };
// }
// let counter = outerFunc();
// console.log(counter.increment());
// console.log(counter.decrement());



 //Questions:- 67?
// console.log(test());
// function test() {
//   return 5;
// }



 //Questions:- 68?
// console.log(foo());
// var foo = function() {
//   return 5;
// };


 //Questions:- 69?
// let a = 1;
// function outer

// () {
//   let b = 2;
//   function inner() {
//     console.log(a, b);
//   }
//   inner();
// }
// outer();


 //Questions:- 70?
// function outer() {
//   let x = 10;
//   return function() {
//     return x++;
//   };
// }

// const a = outer();
// const b = outer();

// console.log(a());
// console.log(b());
// console.log(a());
// console.log(b());


// function outer(){
//     var a = 10;
//      return function (){
//         console.log(a);
//     }
//     inner();
// }

// const result = outer();
// console.log(result);


// function curriedMultiply(a){
//     return function(b){
//         return a*b;
//     }
// }
// console.log(curriedMultiply(2)(3));



