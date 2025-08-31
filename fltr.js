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
// // const int = arr2.filter((x) => arr1.includes(x));
// // const ans = [...setA, ...setB, ...int];
// console.log(setA);
// console.log(setB);



// const arr1 = [1, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 5, 6, 7, 7];
// const ans = [...new Set(arr1)];
// console.log(ans);


// const arr1 = [1, 2, 3, 4, 5, 6];
// const arr2 = [2, 7, 8, 1, 69];
// const ans = [...new Set([...arr1, ...arr2])];
// console.log(ans);



//Q- jo element a or b dono me h.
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


//Q- jo element a,b or c teeno me h.
// const branchA = [
//     {id: 1, name: "mr. sharma"},
//     {id: 2, name: "mr. verma"},
//     {id: 3, name: "mr. mehta"},
//     {id: 7, name: "mr. gupta"},
//     {id: 5, name: "mr. gupta"},
//     {id: 8, name: "mr. gupta"},
// ];

// const branchB = [
//     {id: 3, name: "mr. mehta"},
//     {id: 4, name: "mr. verma"},
//     {id: 5, name: "mr. gupta"},
//     {id: 7, name: "mr. gupta"},
//     {id: 8, name: "mr. gupta"},
// ];
// const branchC = [
//     {id: 3, name: "mr. mehta"},
//     {id: 5, name: "mr. mehta"},
//     {id: 6, name: "mr. verma"},
//     {id: 7, name: "mr. gupta"},
//     {id: 8, name: "mr. gupta"},
// ];
// const res1 = branchA.filter((x) => branchB.some((y) => x.id === y.id));
// // console.log(res1);
// const res2 = res1.filter((x)=> branchC.some((y)=> x.id === y.id))
// console.log(res2);


//Q- repeated element nhi h?
// const branchA = [
//     {id: 1, name: "mr. sharma"},
//     {id: 2, name: "mr. verma"},
//     {id: 3, name: "mr. mehta"},
// ];

// const branchB = [
//     {id: 3, name: "mr. mehta"},
//     {id: 4, name: "mr. verma"},
//     {id: 5, name: "mr. gupta"},
// ];
// const res = branchA.filter((x) => !branchB.some((y) => x.id === y.id));
// const ans  = [...res, ...branchB];
// console.log(ans);



//Q- jo element a me h lekin b me nhi h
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
// const res = branchA.filter((x) => !branchB.some((y) => x.id === y.id));
// console.log(res);


// const opdPatients = [
//   { pid: 1, name: "Arjun" },
//   { pid: 2, name: "Meera" }
// ];

// const ipdPatients = [
//   { pid: 2, name: "Meera" },
//   { pid: 3, name: "Vikas" }
// ];
// const res = opdPatients.filter((x) => !ipdPatients.some((y) => x.pid === y.pid));
// console.log(res);
// const ans = [...res, ...ipdPatients];
// console.log(ans);


// const products = [
//   { id: 1, name: "Pen", price: 50 },
//   { id: 2, name: "Notebook", price: 250 },
//   { id: 3, name: "Power Bank", price: 999 },
//   { id: 4, name: "USB Cable", price: 300 },
//  { id: 5, name: "USB Charger", price: 450 }
// ];
// const price = products.filter((p) => p.price < 500 && p.price > 200);
// console.log(price);


//Questions of date?
// let date = new Date();
// console.log(date);
// date = date.toISOString();
// console.log(date);
// console.log(typeof date);
// let newdate = date.slice(0,10);
// let time = date.slice(11, 19);
// console.log(newdate);
// console.log(time);


// const lectures = [
//   { id: 1, name: "Neha", registeredOn: "2025-03-15" },
//   { id: 2, name: "Amit", registeredOn: "2025-04-01" },
//   { id: 3, name: "Tanvi", registeredOn: "2025-03-28" },
//   { id: 4, name: "Rohan", registeredOn: "2025-02-27" },
// ];
// const res = lectures.filter((l) => l.registeredOn.slice(0, 7) === "2025-03");
// console.log(res);


// 35. Filter lectures that are scheduled on or after "2025-06-01".

// const lectures = [
//   { id: 1, topic: "React Basics", date: "2025-04-28" },
//   { id: 2, topic: "Redux", date: "2025-05-02" },
//   { id: 3, topic: "TypeScript", date: "2025-05-05" },
//   { id: 4, topic: "Node.js", date: "2025-04-30" },
//  { id: 5, topic: "Python", date: "2025-08-15" }
// ];
// const afterdate = lectures.filter((l) => l.date > "2025-06-01");
// console.log(afterdate);

// 36. Filter tasks with dueDate before today (assume today is "2025-04-23").

// const tasks = [
//   { id: 1, title: "Submit Resume", dueDate: "2025-09-20" },
//   { id: 2, title: "Attend Seminar", dueDate: "2025-08-19" },
//   { id: 3, title: "Project Meeting", dueDate: "2025-10-21" },
//   { id: 4, title: "Course Signup", dueDate: "2025-08-18" }
// ];
// let date = new Date();
// console.log(date);
// date = date.toISOString();
// console.log(date);
// let duedate = tasks.filter((d) => d.dueDate < date );
// console.log(duedate);


//Q-38?
// const subscriptions = [
//   { id: 1, user: "Kiran", expiresOn: "2025-04-24" },
//   { id: 2, user: "Rajat", expiresOn: "2025-04-30" },
//   { id: 3, user: "Simran", expiresOn: "2025-05-02" },
//   { id: 4, user: "Ajay", expiresOn: "2025-04-23" },
//   { id: 5, user: "Ajay", expiresOn: "2025-05-23" },
//   { id: 6, user: "Nayan", expiresOn: "2025-04-28" }
// ];
// // const refdate = new Date("2025-04-23");
// // let newdate = new Date("2025-05-03");
// // let diff = (newdate-refdate)/(1000*60*60*24);
// // console.log(diff);


// const valid = subscriptions.filter((s) => {
//   let refdate = new Date("2025-04-23");
//   let newdate = new Date(s.expiresOn);
//   let diff = (newdate - refdate) / (1000 * 60 * 60 * 24);
//   return diff >= 0 && diff <= 7;
// })//.map((x)=>x.user);
// console.log(valid);

//Q. 39?
// const events = [
//   { id: 1, name: "Workshop", date: "2025-04-26" }, // Saturday
//   { id: 2, name: "Hackathon", date: "2025-04-27" }, // Sunday
//   { id: 3, name: "Seminar", date: "2025-04-25" }, // Friday
//   { id: 4, name: "Webinar", date: "2025-04-28" }  // Monday
// ];


