// Questions - 5?
// function MakeSandwich(breadType = "whole wheat", filling){
//     if (breadType === "") breadType = "whole wheat";
// return breadType +" "+ filling;

// }
// let ans = MakeSandwich();
// console.log(ans);
// let res = MakeSandwich("aata", "potato");
// console.log(res);
// let result = MakeSandwich("", "potato");
// console.log(result);
// let ans1 = MakeSandwich("Tomato");
// console.log(ans1);


// Arrow function 
// const MakeSandwich = (breadType = "whole wheat", filling) => {
//     if (breadType === "") breadType = "whole wheat";
// return breadType +" "+ filling;

// }
// let ans = MakeSandwich();
// console.log(ans);
// let res = MakeSandwich("aata", "potato");
// console.log(res);
// let result = MakeSandwich("", "potato");
// console.log(result);


//Questions - 25?
// function createUserProfile(name, email, role = "user"){
//     if(name === "" || email === ""){
//         console.log("null null user");
//         return;
//     }
//     console.log(name);
//     console.log(email);
//     console.log(role);

// }
// createUserProfile();
// createUserProfile("Vinay", "vinay@gmail.com");
// createUserProfile("prajjal", "prajjal@gmail.com", "admin");
// createUserProfile("", "", "admin");


// Arrow function
// const createUserProfile = (name, email, role = "user") => {
//     if(name === "" || email === ""){
//         console.log("null null user");
//         return;
//     }
//     console.log(name);
//     console.log(email);
//     console.log(role);

// }
// createUserProfile();
// createUserProfile("Vinay", "vinay@gmail.com");
// createUserProfile("prajjal", "prajjal@gmail.com", "admin");
// createUserProfile("", "", "admin");


// Question - 38?
// let student = {
//     name: "vinay",
//     age: 21,
//     subjects: ["phy", "che", "sst", "maths", "bio"],
// };
// console.log(student);
// console.log(student.name);
// console.log(student.age);
// console.log(student.subjects);


// Question - 17?
// let book = {
//     title: "My Broken Heart",
//     author: "Vinay Badoliya",
//     reviews: [
//         {
//             id: 1,
//              name: "Vinay",
//             content: "Poor book",
//             rating: 1,

//         },
//                 {
//             id: 2,
//             name: "Anil",
//             content: "Nice book",
//             rating: 4,

//         },
//     ]
// }


// Question - 21?
// function discountPrice(price, discount = 0.1) {
//     if(price === undefined) return 100 - 100 * discount;
//     return price - price*discount;

// }
// let ans = discountPrice();
// console.log(ans);
// let ans1 = discountPrice(120, 15 / 100);
// console.log(ans1);
// let ans2 = discountPrice(140);
// console.log(ans2);
// let ans3 = discountPrice(undefined, 18 / 100);
// console.log(ans3);


// Question - 39?
// function greeting(greet, ...names)
// {
//     console.log(greet);
//     console.log(names);
// }
// greeting("vo lia", "prajjal", "ravi", "vinay", "ajay", "anil");
// greeting("mio amore", "leo", "kiwi", "skylah", "venom", "shiva");


//Arrow function
// const greeting = (greet, ...names) =>
// {
//     console.log(greet);
//     console.log(names);
// }
// greeting("vo lia", "prajjal", "ravi", "vinay", "ajay", "anil");
// greeting("mio amore", "leo", "kiwi", "skylah", "venom", "shiva");


//Question - 23
// function calculatearea(length, width = length){
//     if(length === undefined || width === undefined) return "values not provided";
//     return length * width;
// }
// let ans = calculatearea();
// console.log(ans);
// let ans1 = calculatearea(3, 4);
// console.log(ans1);
// let ans2 = calculatearea(undefined, 7);
// console.log(ans2);
// let ans3 = calculatearea(7, undefined);
// console.log(ans3);


// Arrow function
// const calculatearea = (length, width = length) => {
//     if(length === undefined || width === undefined) return "values not provided";
//     return length * width;
// }
// let ans = calculatearea();
// console.log(ans);
// let ans1 = calculatearea(3, 4);
// console.log(ans1);
// let ans2 = calculatearea(undefined, 7);
// console.log(ans2);
// let ans3 = calculatearea(7, undefined);
// console.log(ans3);

//Question - 19?
// let person = {
//     greet: function (name = "guest") {
// console.log(`hello ${name}`);
//     },
// };
// person.greet();
// person.greet("vinay");
// person.greet(undefined);


//Questtion - 24?
// function greet(...names){
// let c =  names.concat("lio");
// return c;
// }
// let ans = greet("vinay", "prajjal", "laxman");
// console.log(ans); 

// Arrow function
// const greet = (...names) => {
// let c =  names.concat("lio");
// return c;
// }
// let ans = greet("vinay", "prajjal", "laxman");
// console.log(ans); 

//Question - 2?
// function calculateprice(price, taxrate = 0.05){
//     if(price === undefined) return 100 - 100 * taxrate;
//     return price - price * taxrate;
// }

// let ans = calculateprice ();
// console.log(ans);
// let ans1 = calculateprice(200, 18/100);
// console.log(ans1);
// let ans2 = calculateprice(500);
// console.log(ans2);
// let ans3 = calculateprice(undefined, 10/100);
// console.log(ans3);


// Arrow function
// const calculateprice = (price, taxrate = 0.05) => {
//     if(price === undefined) return 100 - 100 * taxrate;
//     return price - price * taxrate;
// }

// let ans = calculateprice ();
// console.log(ans);
// let ans1 = calculateprice(200, 18/100);
// console.log(ans1);
// let ans2 = calculateprice(500);
// console.log(ans2);
// let ans3 = calculateprice(undefined, 10/100);
// console.log(ans3);


//Question - 6?
// function multiply (x, y = 1){
// if(x === "" || x === undefined) return "value not provided";
//     return x*y;
// }
// let ans = multiply();
// console.log(ans);
// let ans1 = multiply(12);
// console.log(ans1);
// let ans2 = multiply("",6);
// console.log(ans2);
// let ans3 = multiply(2,8);
// console.log(ans3);



// Arrow function 
// const multiply =  (x, y = 1) => {
// if(x === "" || x === undefined) return "value not provided";
//     return x*y;
// }
// let ans = multiply();
// console.log(ans);
// let ans1 = multiply(12);
// console.log(ans1);
// let ans2 = multiply("",6);
// console.log(ans2);
// let ans3 = multiply(2,8);
// console.log(ans3);


//Question - 8?
// function buildsentense(subject, verb, object = "something"){
//     if(object === "") object = "something";
//     return subject + " " + verb + " " + object;
// }
// let ans = buildsentense();
// console.log(ans);

// let ans1 = buildsentense("ask", "me", "");
// console.log(ans1);

// let ans2 = buildsentense("you", "", "");
// console.log(ans2);

// Arrow function 
// const buildsentense = (subject, verb, object = "something") => {
//     if(object === "") object = "something";
//     return subject + " " + verb + " " + object;
// }
// let ans = buildsentense();
// console.log(ans);

// let ans1 = buildsentense("ask", "me", "");
// console.log(ans1);

// let ans2 = buildsentense("you", "", "");
// console.log(ans2);


//Question - 16?
// const car = {
//     brand: "XUV",
//     model: "700",
//     year: 2025,
// };
// console.log(car);
// console.log(car.brand);
// console.log(car.model);
// console.log(car.year);


//Question - 10?
// function displayInfo(name, age, city = "unknown"){
//     if(city === "" || city === undefined) return "unknown";
//     return name + " " + age + " " + city;

// }
// let ans = displayInfo();
// console.log(ans);
// let ans1 = displayInfo("Vinay", 21, undefined);
// console.log(ans1);
// let ans2 = displayInfo("Vinay", 21, "Jaipur");
// console.log(ans2); 

// Arrow function 
// const displayInfo = (name, age, city = "unknown") => {
//     if(city === "" || city === undefined) return "unknown";
//     return name + " " + age + " " + city;

// }
// let ans = displayInfo();
// console.log(ans);
// let ans1 = displayInfo("Vinay", 21, undefined);
// console.log(ans1);
// let ans2 = displayInfo("Vinay", 21, "Jaipur");
// console.log(ans2); 


//Question - 11?
// function orderPizza(size, topping = "cheese"){
//     if(topping === "") return "cheese";
//     return size + " " + topping;

// }
// let ans = orderPizza();
// console.log(ans);  
// let ans1 = orderPizza(16, "pepperoni");
// console.log(ans1);
// let ans2 = orderPizza(18);
// console.log(ans2);

//Arrow function
// const orderPizza = (size, topping = "cheese") => {
//     if(topping === "") return "cheese";
//     return size + " " + topping;

// }
// let ans = orderPizza();
// console.log(ans);  
// let ans1 = orderPizza(16, "pepperoni");
// console.log(ans1);
// let ans2 = orderPizza(18);
// console.log(ans2);


//Question - 13?
// function introducePerson(name, profession = "student"){
//     if(profession === "") return "student";
//     return name + " " + profession;
// }
// let ans  = introducePerson();
// console.log(ans);
// let ans1  = introducePerson("Vinay", "SoftwareEngineer");
// console.log(ans1);
// let ans2 = introducePerson("vinay");
// console.log(ans2);

// Arrow function 
// const introducePerson = (name, profession = "student") => {
//     if(profession === "") return "student";
//     return name + " " + profession;
// }
// let ans  = introducePerson();
// console.log(ans);
// let ans1  = introducePerson("Vinay", "SoftwareEngineer");
// console.log(ans1);
// let ans2 = introducePerson("vinay");
// console.log(ans2);



//Question - 22?
// function describePet(petName, petType = "dog"){
//     if(petType === "") petType = "dog";
//     return petName + " " + petType;
// }
// let ans  = describePet();
// console.log(ans);
// let ans1  = describePet("rocky", "bulldog");
// console.log(ans1);
// let ans2  = describePet("romeo");
// console.log(ans2);


// Arrow function 
// const describePet = (petName, petType = "dog") => {
//     if(petType === "") petType = "dog";
//     return petName + " " + petType;
// }
// let ans  = describePet();
// console.log(ans);
// let ans1  = describePet("rocky", "bulldog");
// console.log(ans1);
// let ans2  = describePet("romeo");
// console.log(ans2);


//Question - 28?
// function introduceEmployee (employeeName, position = "intern"){
//     if(position === "") position = "intern";
//     return employeeName + " " + position;
// }
// let ans = introduceEmployee();
// console.log(ans);
// let ans1 = introduceEmployee("Vinay", "Web Doveloper");
// console.log(ans1);
// let ans2 = introduceEmployee("anil");
// console.log(ans2);

//Arrow function
// const  introduceEmployee = (employeeName, position = "intern") => {
//     if(position === "") position = "intern";
//     return employeeName + " " + position;
// }
// let ans = introduceEmployee();
// console.log(ans);
// let ans1 = introduceEmployee("Vinay", "Web Doveloper");
// console.log(ans1);
// let ans2 = introduceEmployee("anil");
// console.log(ans2);


//Question - 35?
// const movie = {
//     title: "pushpa",
//     genre: "action",
//     year: 2021,

// };
// console.log(movie);
// console.log(movie.title);
// console.log(movie.genre);
// console.log(movie.year);


//Question - 36?
// const restaurant = {
//     name: "Masala Kitchen",
//     menu: ["Dal", "Panner", "Rice", "Chapati"],
//     ratings: [2, 3, 4, 5,],
// };
// console.log(restaurant);
// console.log(restaurant.name);
// console.log(restaurant.menu);
// console.log(restaurant.ratings);


//Question - 4?
// function introduce(firstname, lastname, age){
//      return firstname + " " + lastname + " " + age;
    
// }
// let ans = introduce(" vinay", "Badoliya", 21 );
// console.log(ans);
// let ans1 = introduce("i am vinay ", "badoliya ", "& i am 21 years old");
// console.log(ans1);



// Arrow function 
// const introduce = (firstname, lastname, age) => {
//      return firstname + " " + lastname + " " + age;
    
// }
// let ans = introduce(" vinay", "Badoliya", 21 );
// console.log(ans);
// let ans1 = introduce("i am vinay ", "badoliya &", "i am 21 years old");
// console.log(ans1);


//Question - 1?
// function greet(name, greeting){
//     if(greeting === " ") greeting =  "How are you";
//     return name + " " + greeting;
// }
// let ans = greet("vinay", " ");
// console.log(ans);

// Arrow function 
// const greet = (name, greeting) => {
//     if(greeting === " ") greeting =  "How are you";
//     return name + " " + greeting;
// }
// let ans = greet("vinay", " ");
// console.log(ans);


// Question - 18? 
// const laptop = {
//   brand: "HP",           
//   price: 70000,            
//   features: [            
//     "16GB RAM",
//     "512GB SSD",
//     "Intel i5 Processor",
//     "Windows 11"
//   ]
// };
// console.log(laptop);



//Question - 3
// function sumNumbers(...args) {
//   let sum = 0;
//   for (let num of args) {
//     sum += num;
//   }
//   return sum;
// }
// console.log(sumNumbers(3,4,5,6));


//Arrow function
// const sumNumbers = (...args) =>  {
//   let sum = 0;
//   for (let num of args) {
//     sum = sum + num;
//   }
//   return sum;
// }
// console.log(sumNumbers(3,4,5,6));



//Question - 9?
// function addNumbers(...numbers) {
//   let sum = 0;
//   for (let i = 0; i < numbers.length; i++) {
//     sum += numbers[i];
//   }
//   return sum;
// }
// console.log(addNumbers(3,4,5));

// const addNumbers = (...numbers) => {
//   let sum = 0;
//   for (let i = 0; i < numbers.length; i++) {
//     sum += numbers[i];
//   }
//   return sum;
// }
// console.log(addNumbers(3,4,5));



// Question - 12? 
// function makeCofee(type, ...ingredients){
//     return type + " " + ingredients; 
// }
// let ans = makeCofee("Latte", "");
// console.log(ans);
// let ans1 = makeCofee("iced coffe", "with sugar");
// console.log(ans1);


// const makeCofee = (type, ...ingredients) => {
//     return type + " " + ingredients; 
// }
// let ans = makeCofee("Latte", "");
// console.log(ans);
// let ans1 = makeCofee("iced coffe", "with sugar");
// console.log(ans1);



//Question - 30?
// function buildcar (brand, model, year = "current year"){
// if(year === "") year = 2025;
//     return brand + " " + model + " " + year;
// }
// let ans = buildcar()
// console.log(ans);
// let ans1 = buildcar("Mercediz", "S-class", "");
// console.log(ans1);
// let ans2 = buildcar("BMW", "BMWi7", "2015");
// console.log(ans2);


//Arrow function
// const  buildcar  = (brand, model, year = "current year") => {
// if(year === "") year = 2025;
//     return brand + " " + model + " " + year;
// }
// let ans = buildcar()
// console.log(ans);
// let ans1 = buildcar("Mercediz", "S-class", "");
// console.log(ans1);
// let ans2 = buildcar("Mercediz", "S-class", "2015");
// console.log(ans2);


//Question - 31?
// function registeruser(username, ...properties){
//     return username + " " + properties;  
// }

// let ans = registeruser("vinay badoliya", "vinaybadoliya2004@gmail.com", 21);
// console.log(ans);


// const registeruser = (username, ...properties) => {
//     return username + " " + properties;  
// }

// let ans = registeruser("vinay badoliya", "vinaybadoliya2004@gmail.com", 21);
// console.log(ans);



//Question - 32
// function faavritefood(food, ...ingredients){
//     return food + " " + ingredients; 
// }
// let ans = faavritefood("burgar", "");
// console.log(ans);
// let ans1 = faavritefood("pizza", "with extra cheese");
// console.log(ans1);




//Question - 33?
// function assignTask(task, employee = "unassigned"){
//     if(employee === "") employee = "unassigned";
//     return task + " " + employee;
// }
// let ans = assignTask();
// console.log(ans);
// let ans1 = assignTask("Design");
// console.log(ans1);
// let ans2 = assignTask("Design", "assigned");
// console.log(ans2);



//Arrow function
// const assignTask = (task, employee = "unassigned") => {
//     if(employee === "") employee = "unassigned";
//     return task + " " + employee;
// }
// let ans = assignTask();
// console.log(ans);
// let ans1 = assignTask("Design");
// console.log(ans1);
// let ans2 = assignTask("Design", "assigned");
// console.log(ans2);



//Question - 37?
// const phone = {
//   brand: "Viv0",       
//   model: "Vivo V36",     
//   price: 15000,            
  
//   getInfo: function() {
//     return `Brand: ${this.brand}, Model: ${this.model}, Price: ₹${this.price}`;
  
//   }
// };

// console.log(phone.getInfo());



//Question -40;
// const house = {
//   Address: "Ridhi Sidhi Nagar",
//   Size: 1350,
//   Price: 1000000,

// getDetails(){
//        return `Address: ${this.Address}, Size: ${this.Size}, Price: ₹${this.Price}`;
// }
// };
// console.log(house.getDetails());


//Question - 15?
// function buildPerson(firstName, lastName) {
//   return {
//     firstName: firstName,
//     lastName: lastName
//   };
// }


// const person = buildPerson("Vinay", "Badoliya");
// console.log(person);



//Question - 26?
// function divideNumbers(a, b = 1) {
//   return a / b;
// }
// console.log(divideNumbers(10));     
// console.log(divideNumbers(10,2));

//Arrow function
// const divideNumbers = (a, b = 1) => {
//   return a / b;
// }
// console.log(divideNumbers(10));     
// console.log(divideNumbers(10,2));

//Question - 7?
// function getTotalPrice(...prices) {
//   let total = 0;
//   for (let price of prices) {
//     total += price;
//   }
//   return total;
// }
// console.log(getTotalPrice(100, 250, 75));    
// console.log(getTotalPrice());  



//Arrow function
// const getTotalPrice = (...prices) => {
//   let total = 0;
//   for (let price of prices) {
//     total += price;
//   }
//   return total;
// }
// console.log(getTotalPrice(100, 250, 75));    
// console.log(getTotalPrice());  



//Question - 14?
// function findMax(...numbers) {
//   let max = -Infinity;
//   for (let num of numbers) {
//     if (num > max) {
//       max = num;
//     }
//   }
//   return max;
// }

// console.log(findMax(10, 45, 23, 89, 12));  
// console.log(findMax());  


//Arrow function
// function findMax(...numbers) {
//   let max = -Infinity;
//   for (let num of numbers) {
//     if (num > max) {
//       max = num;
//     }
//   }
//   return max;
// }

// console.log(findMax(10, 45, 23, 89, 12));  
// console.log(findMax());  


//Question - 20?
// function buildTeam(...members) {
//   return members;
// }
// console.log(buildTeam("vinay", "anil", "anuj"));  
// console.log(buildTeam()); 

//Arrow function
// const buildTeam = (...members) =>  {
//   return members;
// }
// console.log(buildTeam("vinay", "anil", "anuj"));  
// console.log(buildTeam()); 



//Question - 27?
// function combineArrays(...arrays) {
//   let combined = [];
//   for (let arr of arrays) {
//     combined = combined.concat(arr);
//   }
//   return combined;
// }

// console.log(combineArrays([1, 2], [3, 4], [5])); 
// console.log(combineArrays());

//Arrow function
// const combineArrays = (...arrays) => {
//   let combined = [];
//   for (let arr of arrays) {
//     combined = combined.concat(arr);
//   }
//   return combined;
// }

// console.log(combineArrays([1, 2], [3, 4], [5])); 
// console.log(combineArrays())


//Question - 29?
// function findAverage(...scores) {
//   if (scores.length === 0) return 0;

//   let total = 0;
//   for (let score of scores) {
//     total += score;
//   }

//   return total / scores.length;
// }
// console.log(findAverage(80, 90, 70));  
// console.log(findAverage());   


//Arrow function
// function findAverage(...scores) {
//   if (scores.length === 0) return 0;
//   let total = 0;
//   for (let score of scores) {
//     total += score;
//   }

//   return total / scores.length;
// }
// console.log(findAverage(80, 90, 70));  
// console.log(findAverage()); 



//Question - 34?
// function createShoppingList(...items) {
//   return items;
// }

// console.log(createShoppingList("Milk", "Bread", "Eggs"));  
// console.log(createShoppingList()); 


//Arrow function
// const createShoppingList = (...items) => {
//   return items;
// }

// console.log(createShoppingList("Milk", "Bread", "Eggs"));  
// console.log(createShoppingList()); 



// let employee = { name: "Amit", age: 28 };
//  function update(emp) {
//  emp.age = 30;
//  }
//  update(employee);
//  console.log(employee.age);


// let salary = 50000;
// function increment(sal) {
//   sal += 10000;
// }
// increment(sal);
// console.log(sal);


// let doctor = { id: 111 };
// function overwrite(doc) {
//   doc = { id: 999 };
// }
// overwrite(doctor);
// console.log(doctor.id);

// let data = { year: 2023 };
// function forward(obj) {
//   obj.year++;
// }
// forward(data);
// console.log(data.year);



