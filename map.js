// const bills = [1000, 1500, 2000];
// const ans = bills.map((bill) => bill + (bill*18)/100);
// console.log(ans);
// console.log(bills);


// const str = "vinay";
// let ans = str[0].toUpperCase() + str.slice(1);
// console.log(str);
// console.log(ans);


//  const str = "prajjal";
// const ans = str.charAt(0).toUpperCase() + str.slice(1);
// console.log(ans);
// console.log(str);

// const employees = ["raj", "neha", "amit"];
// const ans = employees.map((emp) => emp.charAt(0).toUpperCase()+emp.slice(1));
// console.log(ans);


// const doctors = ["singh", "verma", "chatterjee"];
// const newdr = doctors.map((d) => `Dr.${d}`);
// console.log(newdr);


// const str = "06:00";
// const time = parseInt(str.split(":")[0]);
// const newtime =
//   time > 12 && time < 24
//     ? (time % 12).toString() + ":" + str.split(":")[1] + "PM"
//     : (time % 12).toString() + ":" + str.split(":")[1] + "AM";
// console.log(newtime);



// const times = ["09:00", "13:00", "18:30"];
// const res = times.map((str) => {
//   const time = parseInt(str.split(":")[0]);
//   return time > 12 && time < 24
//     ? (time % 12).toString() + ":" + str.split(":")[1] + "PM"
//     : (time % 12).toString() + ":" + str.split(":")[1] + "AM";
// });
// console.log(res);

// const staff = ["Nurse A", "Nurse B"];
// const emp = staff.map((nurse) => {
//     return{ 
//         nurse,
//         present: "true",
//     };
// });
// console.log(emp);



// const urls = ["google", "facebook", "amazon"];
// // www.google.com
// const newlink = urls.map((u) => `www.${u}.com`);
// console.log(newlink);



// const arr = [123432, 42312, 56789, 7896542, 369123];
// // arr.split("");
//  arr.reverse("");
// console.log(arr);



// const str = "I love India";
// const arr = str.split(" ");
// console.log(arr);
// arr.reverse();
// console.log(arr);
// const ans = arr.map((x) => {
//     const chars = x.split("");
//     let words = chars.reverse();
//     return words.join("");
//   })
//   .join(" ");
// console.log(ans);



// const str = "I love India";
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




// const arr = ["Prajjal dhar", "Mohit aggrawal", "Dinesh Singh", "Raju Pratap Singh", "Mukul chandra singh"];
// let ans  = arr.map((arr) => arr.split(" "));
// console.log(ans);



// const arr = [123432, 42312, 56789, 7896542, 369123];
// const ans = arr.map((ele) => {
//   ele = ele.toString();
//   return ele.length % 2 === 0
//     ? ele
//         .slice(0, ele.length / 2)
//         .split("")
//         .reverse()
//         .join("") + ele.slice(ele.length / 2)
//     : ele
//         .slice(0, ele.length / 2 + 1)
//         .split("")
//         .reverse()
//         .join("") + ele.slice(ele.length / 2 + 1);
// });
// console.log(ans);


// const arr1 = [2, 3, 4, 5, 6, 7, 8, 9];
// const arr2 = [1, 2, 3, 4, 5, 6, 7, 17];
// const setA = arr1.filter((x) => !arr2.includes(x));
// const setB = arr2.filter((x) => !arr1.includes(x));
// const int = arr2.filter((x) => arr1.includes(x));
// const ans = [...setA, ...int, ...setB];
// console.log(ans);

// const arr = [1, 2, 3, 4, 5, 6 , 7, 8];
// let ans  = arr.filter((x) => x % 2 === 0);
// console.log(ans);

// const arr = [{
//     id: 1,
//     empName: "Vinay",
//     empSalary: 500000000,
// },

// {
//     id: 2,
//     empName: "Vijay",
//     empSalary: 400000000,
// }, 
// {
//     id: 3,
//     empName: "Anil",
//     empSalary: 1000000,
// },
// {
//     id: 4,
//     empName: "Shiva",
//     empSalary: 700000,
// },
// {
//     id: 5,
//     empName: "Anuj",
//     empSalary: 100000,
// },
// ];
// let ans  = arr.filter((x)  => x.empSalary > 1000000);
// console.log(ans);


// const arr1 = [1, 2, 4, 5, 6, 7, 17];
// const arr2 = [2, 3, 4, 5, 6, 7, 8, 9];
// // const arr3 = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// const setA = arr1.filter((x) => !arr2.includes(x));
// const setB = arr2.filter((x) => !arr1.includes(x));
// const int = arr2.filter((x) => arr1.includes(x));
// const ans = [...setA, ...setB, ...int];
// console.log(ans);

// const arr1 = [1, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 5, 6, 7, 7];
// const ans = [...new Set(arr1)];
// console.log(ans);


// const arr1 = [1, 2, 3, 4, 5, 6];
// const arr2 = [2, 7, 8, 1, 69];
// const ans = [...new Set([...arr1, ...arr2])];
// console.log(ans);

// const branchA = [
//     {id: 1, name: "mr. sharma"},
//     {id: 2, name: "mr. verma"},
//     {id: 3, name: "mr. mehta"},
// ];

// const branchB = [
//     {id: 3, name: "mr. mehta"},
//     {id: 4, name: "mr. verma"},
//     {id: 5, name: "mr. gupta"},
//     {id: 3, name: "mr. khan"},
// ];
// const res = branchA.filter((x) => branchB.some((y) => x.id === y.id));
// console.log(res);


// const branchA = [
//     {id: 1, name: "mr. sharma"},
//     {id: 2, name: "mr. verma"},
//     {id: 3, name: "mr. mehta"},
//     {id: 7, name: "mr. gupta"},
//     {id: 5, name: "mr. gupta"},
// ];

// const branchB = [
//     {id: 3, name: "mr. mehta"},
//     {id: 4, name: "mr. verma"},
//     {id: 5, name: "mr. gupta"},
//     {id: 7, name: "mr. gupta"},
// ];
// const branchC = [
//     {id: 3, name: "mr. mehta"},
//     {id: 5, name: "mr. mehta"},
//     {id: 6, name: "mr. verma"},
//     {id: 7, name: "mr. gupta"},
// ];
// const res1 = branchA.filter((x) => branchB.some((y) => x.id === y.id));
// // console.log(res1);
// const res2 = res1.filter((x)=> branchC.some((y)=> x.id === y.id))
// console.log(res2);


// const arr = [1, 2, 3, 4, 5];
// let ans = arr.slice(3);
// console.log(ans);
// console.log(arr);




// const str = "vinay";
// let ans = str[0].toUpperCase() + str.slice(1);
// console.log(ans);


// const arr = [1, 2, 3, 4, 5];
// arr.push(6);
// arr.pop();
// arr.unshift(8);
// arr.shift();
// console.log(arr);



// const arr = [1, 2, 3, 4, 5];
// let ans = arr.slice(0,2);
// console.log(ans);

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



// function sum() {
//   let total = 0;
//   for (let i = 0; i < arguments.length; i++) {
//     total += arguments[i];
//   }
//   console.log(total);
// }
// sum(1, 2, 3, 4);

// function sum (a,b) {
//   // console.log(arguments);

//   return a+b;
  
// };

// console.log(sum(1, 2,4,5));



