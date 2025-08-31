// const student = {
//     name: "Amit",
//     age: 21,
//     city: "Dehli",
// };
// console.log(student);

// const obj = {
//     1: "hello",
//     abc: "hii",
//     true: "hey",
// [1 + 2]: "three",
// };
// console.log(obj["1"]); 


// const product = {
//     id: 101,
//     name: "wireless mouse",
//     price: 100,
// };
// const keys = Object.keys(product);
// console.log(keys);

// const user = {
//     username: "admin",
//   email: "admin@example.com",

// };
// Object.keys(user).forEach(key => {
//     console.log(key.charAt(0).toUpperCase() + key.slice(1));
    
// });

// const product = {
//     id: 101,
//     name: "wireless mouse",
//     price: 100,
// };
// const value = Object.values(product);
// console.log(value);

// const product = {
//     id: 101,
//     name: "wireless mouse",
//     price: 100,

// };
// const prod = Object.entries(product);
// console.log(prod);


//Question - 1?
// const person = {name: "Bob", age: 30};
// delete person.age;
// console.log(person);


//Question - 2?
// const obj = { x: 10, y: 20 };
// console.log("z" in obj);


//Question - 3?
// const obj = { a: 1, b: 2 };
// console.log(Object.keys(obj));

//Question - 4?
// const person = { name: "Alice" };
// console.log(person.age || "Not defined");


//Question - 5?
// const obj = { a: 5, b: 10, c: 15 };
// console.log(Object.values(obj));

//Question - 6?
// const obj = { a: 1, b: 2 };
// console.log(Object.entries(obj));

//Question - 7?
// const person = { name: "Jane", age: 22 };
// console.log(person.gender ?? "Unknown");


//Question - 8?
// const obj = { x: 10 };
// Object.freeze(obj);
// obj.y = 20;
// console.log(obj);

//Question - 9?
// const obj = { a: 1, b: 2, c: 3 };
// console.log(Object.values(obj).reduce((sum, value) => sum + value));

//Question - 10?
// const obj1 = { a: 1 };
// const obj2 = { b: 2 };
// const merged = { ...obj1, ...obj2 };
// console.log(merged);


//Question - 11?
// const obj = { a: 1, b: 2, c: 3 };
// console.log(Object.keys(obj).join(", "));


//Question - 12?
// const obj = { a: 5, b: 10 };
// console.log(Object.values(obj).filter((val) => val > 5));


//Question - 13?
// const obj = { x: 1, y: 2 };
// const sum = Object.values(obj).reduce((total, val) => total + val, 0);
// console.log(sum);


//Question - 14?
// const obj = { a: 10 };
// const desc = Object.getOwnPropertyDescriptor(obj, "a");
// console.log(desc.writable);


//Question - 15?
// const obj = { a: 5, b: 10 };
// console.log(Object.isFrozen(obj));


//Question - 16?
// const obj = { a: 1, b: 2 };
// const json = JSON.stringify(obj);
// console.log(json);


//Question - 17?
// const obj = { a: 1 };
// const clone = JSON.parse(JSON.stringify(obj));
// console.log(clone);


//Question - 18?
// const obj = { x: 10, y: 20, z: 30 };
// const result = Object.keys(obj).map((key) => obj[key] * 2);
// console.log(result);


//Question - 19?
// const obj = { a: 5 };
// Object.defineProperty(obj, "b", { value: 10, writable: false });
// obj.b = 20;
// console.log(obj.b);


//Question - 20?
// const obj = { a: 1, b: 2 };
// Object.defineProperty(obj, "sum", {
//   get() {
//     return this.a + this.b;
//   },
// });
// console.log(obj.sum);



// Coding QUESTIONS:

//Question - 1?
// const employee = { name: "Raj", age: 30, dept: "HR" };
// // 👉 Remove the age property and print the object.
// delete employee.age;
// console.log(employee);


//Question - 2?
// const product = { id: 101, name: "Laptop", price: 50000 };
// // 👉 Check if "discount" property exists in the object and print result.
// console.log("discount" in product);


//Question - 3?
// const doctor = { id: 1, name: "Dr. Mehta", specialty: "Cardiology" };
// // 👉 Print all the keys of the object.
// const ans = Object.keys(doctor);
// console.log(ans);


//Question - 4?
// const item = { id: 5, name: "Shoes" };
// // 👉 Print category if available, otherwise print "General".
// console.log(item.print || "General");


//Question - 5?
// const medicineStock = { paracetamol: 50, aspirin: 30, insulin: 10 };
// // 👉 Print all stock values in an array.
// const ans = Object.values(medicineStock);
// console.log(ans);


//Question - 6?
// const emp = { id: 201, name: "Sneha", role: "Manager" };
// // 👉 Print all key–value pairs as an array.
// const keyValuePairs = Object.entries(emp);
// console.log(keyValuePairs);



//Question - 7?
// const doc = { name: "Dr. Sharma", specialization: "Dermatology" };
// // 👉 Print doctor's experience if available, otherwise print "Unknown".
// console.log(doc.experience || "Unknown");



//Question - 8?
// const product = { id: 10, name: "Mobile" };
// // 👉 Freeze the product and try to add a new property price = 15000. Print the object.
//  Object.freeze(product);
//  product.prize = 15000;
//  console.log(product);


//Question - 9?
// const medicines = { paracetamol: 50, aspirin: 30, insulin: 10 };
// // 👉 Find the total quantity of medicines.
// const totalQuantity = Object.values(medicines).reduce((sum, qty) => sum + qty, 0);
// console.log(totalQuantity);


//Question - 10?
// const personal = { name: "Ravi" };
// const official = { role: "Engineer" };
// // 👉 Merge both objects into one and print.
// const merge = {...personal, ...official};
// console.log(merge);


//Question - 11?
// const product = { id: 101, name: "Tablet", price: 20000 };
// // 👉 Print all keys of the object as a single comma-separated string.
// const ans = Object.keys(product).join(",");
// console.log(ans);



//Question - 12?
// const stock = { paracetamol: 50, aspirin: 5, insulin: 2 };
// // 👉 Print only those stock values greater than 10.
// const ans = Object.entries(stock).filter(([_, qty]) => qty > 10);
// console.log(ans);


//Question - 13?
// const fees = { drA: 500, drB: 700, drC: 300 };
// // 👉 Calculate total consultation fee.
// const tatalFee = Object.values(fees).reduce((sum, fee) => fee + sum, 0);
// console.log(tatalFee);


//Question - 14?
// const emp = { id: 202 };
// // 👉 Get the property descriptor of id and print whether it is writable.
// console.log(emp);
// const descriptor = Object.getOwnPropertyDescriptor(emp, "id");
// console.log("Writable:", descriptor.writable);


//Question - 15?
// const product = { id: 55, name: "Watch" };
// // 👉 Check whether the object is frozen or not.
// console.log(Object.isFrozen(product));



//Question - 16?
// const emp = { id: 301, name: "Kiran", role: "HR" };
// // 👉 Convert this object into JSON string and print.
// const jsonString = JSON.stringify(emp);
// console.log(jsonString);


//Question - 17?
// const patient = { id: 1, name: "Amit", disease: "Flu" };
// // 👉 Deep clone this object using JSON.parse(JSON.stringify()) and print clone.
// const clone = JSON.parse(JSON.stringify(patient));
// console.log(clone);



//Question - 18?
// const products = { laptop: 50000, phone: 20000, watch: 5000 };
// // 👉 Create a new array where all prices are doubled.
// const doublePrice = Object.values(products).map((p) => p * 2);
// console.log(doublePrice);


//Question - 19?
// const medicine = { name: "Paracetamol" };
// // 👉 Define a non-writable property type = "Tablet". Try to update it to "Capsule". Print the final value.
//  medicine.type = "Tablet"; 
// const updateType = medicine.type = "capsule";
// console.log(updateType);
// console.log(medicine);


//Question - 20?
// const emp = { basic: 30000, bonus: 5000 };
// // 👉 Add a getter property totalSalary that returns sum of basic + bonus. Print emp.totalSalary.
// const totalSalary = Object.values(emp).reduce((sum, sal) => sum + sal, 0);
// console.log(totalSalary);



//Question - 21?
// { IT: ["Amit", "Ravi"], HR: ["Neha"] }
// const employees = [
//   { id: 1, name: "Amit", dept: "IT" },
//   { id: 2, name: "Neha", dept: "HR" },
//   { id: 3, name: "Ravi", dept: "IT" },
// ];

// const ans = employees.reduce((acc,ch) => {
//     const {id, name, dept} = ch;
// acc[dept] = (acc [dept] || []).concat(name);
// return acc;
// },{});
// console.log(ans);



//Question - 22?
// 👉 Create an object grouping products by category.

// const products = [
//   { id: 1, name: "Shirt", category: "Clothing" },
//   { id: 2, name: "Jeans", category: "Clothing" },
//   { id: 3, name: "Laptop", category: "Electronics" },
// ];
// const ans = products.reduce((acc, ch) => {
//     const{id, name, category} =ch;
//     acc[category] = (acc[category] || []).concat(name);
//     return acc;
// },{});
// console.log(ans);


//Question - 23?
// { Flu: 2, Diabetes: 1 }

// const patients = [
//   { id: 1, name: "Amit", disease: "Flu" },
//   { id: 2, name: "Riya", disease: "Diabetes" },
//   { id: 3, name: "Sam", disease: "Flu" },
// ];
// const ans = patients.reduce((acc, ch) => {
//     acc[ch.disease] = (acc[ch.disease] || 0) + 1;
//     return acc;
// }, {});
// console.log(ans);



//Question - 24?
// 👉 Find the medicine with the highest stock.

// const stock = { paracetamol: 50, aspirin: 30, insulin: 10 };
// const highestStockMed = Object.entries(stock).reduce((x, acc) => {
//   return acc[1] > x[1] ? acc : x;
// });
// console.log(highestStockMed);



//Question - 25?
// { 1: { id:1, name:"Amit" }, 2: { id:2, name:"Neha" } }

// const employees = [
//   { id: 1, name: "Amit" },
//   { id: 2, name: "Neha" }
// ];

// const ans = employees.reduce((acc, ch) => {
//     acc[ch.id] = ch;  
//     return acc;
// }, {});
// console.log(ans);



//Question - 26?
// 👉 Find total cart value.

// const cart = [
//   { name: "Shirt", price: 1000, qty: 2 },
//   { name: "Shoes", price: 2000, qty: 1 },
// ];
// const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
// console.log(total);



//Question - 27?
// { Cardiology: ["Dr. A", "Dr. C"], Neurology: ["Dr. B"] }

// const doctors = [
//   { id: 1, name: "Dr. A", specialization: "Cardiology" },
//   { id: 2, name: "Dr. B", specialization: "Neurology" },
//   { id: 3, name: "Dr. C", specialization: "Cardiology" },
// ];
// const ans = doctors.reduce((acc, ch) => {
//     const {id, name, specialization} = ch;
//     acc[specialization] = (acc [specialization] || []).concat(name);
//     return acc;
// }, []);
// console.log(ans);


//Question - 28?
// 👉 Return only medicines with stock >= 20.

// const stock = [
//   { name: "Paracetamol", qty: 50 },
//   { name: "Insulin", qty: 5 },
//   { name: "Aspirin", qty: 20 },
// ];
// const ans = stock.filter((s) => s.qty >=20);
// console.log(ans);


//Question - 29?
// 👉 Find the product with the highest price.

// const products = [
//   { id: 1, name: "Shirt", price: 1200 },
//   { id: 2, name: "Laptop", price: 50000 },
//   { id: 3, name: "Shoes", price: 2500 }
// ];
// const highestprice = products.reduce((max, item) => {
//   return item.price > max.price ? item : max
// });
// console.log(highestprice);


//Question - 30?
// const employees = [
//   { name: "Amit", salary: 25000 },
//   { name: "Neha", salary: 60000 },
//   { name: "Ravi", salary: 45000 },
// ];
// // const ans = employees.sort((a, b) => a.salary - b.salary);
// // console.log(ans);
// const ans = [
//   { name: "Amit", salary: 25000 },
//   { name: "Neha", salary: 60000 },
//   { name: "Ravi", salary: 45000 },
// ];

// const grouped = employees.reduce((acc, emp) => {
//   let key;

//   if (emp.salary < 30000) {
//     key = "low";
//   } else if (emp.salary <= 50000) {
//     key = "mid";
//   } else {
//     key = "high";
//   }

//   acc[key] = (acc[key] || []).concat(emp.name); 
//   return acc;
// }, {});

// console.log(grouped);


