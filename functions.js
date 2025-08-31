// const calculator = (a, b, operation) => operation(a,b);
// let ans = calculator(3, 5, (a, b) => a + b);
// console.log(ans);


// const str = "vinay";
// console.log(typeof "vinay");


//1. no return no arguments
// function abc(){ //parameters
//     console.log("hello");
// }
// abc(); //Arguments


// 2. with arguments and no return function

// function abc(a, b, c, d, e, f, g){
//     console.log(a, b, c, d, e, f, g)
// }
// abc(3,4,5,6,7,8,9);


// function abc(){
// console.log(typeof arguments);
// console.log(arguments);
// }
// abc(3,4,5,6,7,8,9);



// const arr = [1,2,3,4,5, "Vinay", "kiwi", "kite"]; // ye hota h Hetrogeneous.
// strtucturing => grouping collections.
// const arr = [1,2,3,4,5, "Vinay", "kiwi", "kite"];
// //strtucturing => grouping collections.
// const[a,b, ...c] = arr; ...c arr ke case me  spreading operator hota h. or function ke case me rest operator hota h.
// //de-structurring
// // console.log(a);
// // console.log(b);
// console.log(c);
//Note:- 1. agar mene kisi variable ko value nahi diya h to use undefined assign hoga.
//Note:- 2. agar kisi fxn mai se kuch bhi return nahi krwaya or vo ek return type wala fxn h to uske ander se undefined milega


//oops concept
//Dynamic memory allocation
// function car(model, Brand, year){
// console.log(model, Brand, year);
// }
// let obj = new car("700", "XUV", 2025); //heap me jayega because isme new keyword ka use kiya gya h.
// //pqrameter constructer
// let obj1 = new car(); //default constructor



//Static memory allocation
// function car(model, Brand, year){
// console.log(model, Brand, year);
// }
// let obj = new car("700", "XUV", 2025);  //stack me jayega
// //pqrameter constructor
// car(); //default constructor


// function car(model = "xxx", Brand = "xxx", year = "xxxx"){
// console.log(model, Brand, year);
// }
// car("700", "XUV", 2025);  //stack me jayega
// //pqrameter constructer
// car(); 
// car("Xuv");//default construction


// function car(model = "xxx", Brand = "xxx", year = "xxxx"){
// console.log(model, Brand, year);
// }
// car("700", "XUV", 2025);  //stack me jayega
// //pqrameter constructer
// car(); 
// car("Xuv" ,2015);//default construction



// const str = "vinay";
// let ans = str[0].toUpperCase() + str.slice(1);
// console.log(ans);