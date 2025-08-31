// let arr = [1, 2, 3, 4, 5, 6];
//  arr.push(14);
// console.log(arr);
// arr.pop();
// console.log(arr);

//whatsapp massages project ?
// const whatsapp = () => {
// let msgs = [];

//      return {
//         addmsg: (content) => {
//             msgs.unshift(content);
//         },
//         removemsg: () => {
//         msgs.shift();
//         },
//         display: () => {
//             console.log(msgs);
//         },
//      };
// };
// const app = whatsapp();
// app.display();
// app.addmsg("hii");
// app.display();
// app.addmsg("hello");
// app.display();
// app.addmsg("kkrh");
// app.display();
// app.removemsg();
// app.display();


// const whatsapp = () => {
// let msgs = [];
// let deletedmsg = [];
//      return {
//         addmsg: (content) => {
//             msgs.push(content);
//         },
//         removemsg: () => {
//         const delmsgs = msgs.pop();
//         deletedmsg.push(delmsgs);
//         },
//         display: () => {
//             console.log(msgs);
//         },
//         displaydeletedmessages: () => {
//             console.log(deletedmsg);
//         }
//      };
// };
// const app = whatsapp();
// app.display();
// app.addmsg("hii");
// app.display();
// app.addmsg("hello");
// app.display();
// app.addmsg("kkrh");
// app.addmsg("kha ja rhe ho");
// app.display();
// app.removemsg();
// app.display();
// app.removemsg();
// app.display();
// app.displaydeletedmessages();


// const arr = [1, 2, 3, 4];
// const arr2 = [];
// while(arr.length !== 0) {
//     arr2.push(arr.pop());
// }
// console.log(arr2);


// const Employee = () => {
//     let employees = [];
//     return {

//         addmsgs: (content) => {
//             employees.push(content);
//         },
//         removemsg: () => {
//         // employees.pop();
//         const delmsgs = employees.pop();
//          deletedmsg.push(delmsgs);
//         },
//         addemployee: (emp) => {
//             employees.push(emp);
//         },
        
//         display: () => {
//             console.log(employees);
//         },
//         displaydeletedmessages: () => {
//             console.log(deletedmsg);
//         },
//     };
// };
// const emp = Employee();
// emp.addemployee({empid: 1, empName: "vinay", empSal: 343535});
// emp.addemployee({empid: 2, empName: "prajjal", empSal: 343535});
// emp.display();
// emp.removemsg();
// emp.display();
// emp.displaydeletedmessage();




// const addToCart = (product) => {
// let cartItems = [];

//     cartItems.push(product);
// };

// const add = addToCart();
// add.addToCart("Laptop");


//Question - 1?
// const addTocart = () => {
// let items = [];

//      return {
//         addmsg: (content) => {
//             items.push(content);
//         },
//         removemsg: () => {
//         items.pop();
//         },
//         display: () => {
//             console.log(items);
//         },
//      };
// };
// const web = addTocart();
// web.display();
// web.addmsg("laptop");
// web.display();
// web.addmsg("computer");
// web.addmsg("headphone");
// web.display();

// Question - 2?
// const taskList = () => {
//   let tasks = [];
//   return {
//     addtask: (t) => {
//       tasks.push(t);
//     },
//     display: () => {
//       console.log(tasks);
//     },
//   };
// };
// const task = taskList();
// task.addtask("Finish project report");
// task.display();
// task.addtask("Attend team Meeting");
// task.addtask("Review code");
// task.display();



// Question - 3?
// const likedpost = () => {
//   let likedUsers = [];
//   return {
//     addlike: (username) => {
//       likedUsers.push(username);
//     },
//     display: () => {
//       console.log(likedUsers);
//     },
//   };
// };
// const like = likedpost();
// like.addlike("vinay");
// like.display();
// like.addlike("anil");
// like.addlike("anuj");
// like.display("");


//Question - 4?
// const createPlaylist = () => {
//   let  myPlaylist = [];
//   return {
//     addmovie: (moviename) => {
//       myPlaylist.push(moviename);
//     },
//     removemovie: () => {
//         myPlaylist.pop();
//         },
//     display: () => {
//       console.log(myPlaylist);
//     },
//   };
// };
// const name = createPlaylist();
// name.addmovie("saiyara");
// name.display();
// name.removemovie();
// name.display();
// name.addmovie("Gadar 2");
// name.addmovie("Pushpa");
// name.addmovie("Kill");
// name.display();


//Question - 5?
// const createAttendenceList = () => {
//     let attendanceList = [];
//     return {
//         addStudent: (studentName) => {
//             attendanceList.push(studentName);
//         },
       
        
//         display: () => {
//             console.log(attendanceList);
//         },
       
//     };
// };
// const stu = createAttendenceList();
// stu.addStudent({stuRollno: 101, stuName: "vinay"});
// stu.addStudent({stuRollno: 102, stuName: "Anil"});
// stu.addStudent({stuRollno: 102, stuName: "Shiva"});
// stu.addStudent({stuRollno: 102, stuName: "Anuj"});
// stu.display();


//Question - 6?
// const createOrderQueue = () => {
//   let  orderQueue = [];
//   return {
//     addOrder: (order) => {
//       orderQueue.unshift(order);
//     },
    
//     display: () => {
//       console.log(orderQueue);
//     },
//   };
// };
// const takeOrder = createOrderQueue();
// takeOrder.addOrder("Burgar");
// takeOrder.addOrder("Pizza");
// takeOrder.display();
// takeOrder.addOrder("Pasta");
// takeOrder.addOrder("coldCofee");
// takeOrder.display();


//Question - 7?
// const createEmergencyContacts = () => {
//   let  emergencyContacts = [];
//   return {
//     addContact: (ContactName) => {
//       emergencyContacts.push(ContactName);
//     },
    
//     display: () => {
//       console.log(emergencyContacts);
//     },
//   };
// };
// const contact = createEmergencyContacts();
// contact.addContact("Police - 100");
// contact.addContact("Fire Brigade- 101");
// contact.addContact("Ambulance - 102");
// contact.display();


//Question - 8?
// const createChat = () => {
//   let  chatMassages = [];
//   return {
//     addMessage: (massage) => {
//       chatMassages.push(massage);
//     },
    
//     display: () => {
//       console.log(chatMassages);
//     },
//   };
// };
// const chat = createChat();
// chat.addMessage("hii");
// chat.addMessage("how are you");
// chat.addMessage("where are you");
// chat.addMessage("what are you doing");
// chat.display();


//Question - 9?
// const createQuestionbank = () => {
//     let questionBank = [];

//     return {
//         addQuestion:  (newQuestion) =>{
//             questionBank.push(newQuestion);

//         },
//         display : () => {
//             console.log(questionBank);
//         },
//     };
// };
// let question = createQuestionbank();
// question.addQuestion("What is laxical scope");
// question.addQuestion("What do you mean by closere");
// question.addQuestion("What is four pillers of oops");
// question.addQuestion("What is array");
// question.display();



//Question - 10?
// const createInventorylist = () => {
//     let inventoryList = [];
//     return {
//         addProduct: (product) => {
//             inventoryList.push(product);
//         },
       
        
//         display: () => {
//             console.log(inventoryList);
//         },
       
//     };
// };
// const  warehouse = createInventorylist();
// warehouse.addProduct({id: 1, name: "Laptop", quantity: 10});
// warehouse.addProduct({id: 2, name: "Mouse", quantity: 50 });
// warehouse.addProduct({id: 3, name: "keyboard", quantity: 30 });
// warehouse.display();


// const array = new Array(10).fill(1);
// console.log(array);

// const fib = (n) => (n === 0 || n === 1 ? n : fib(n - 1) + fib(n - 2));
// console.log(fib(7));



