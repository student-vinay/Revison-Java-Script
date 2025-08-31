// question :- 1?
// const patients = [
//   { id: 1, name: "Rohan", admitted: true },
//   { id: 2, name: "Anjali", admitted: false },
//   { id: 3, name: "Vikram", admitted: true },
//   { id: 4, name: "Sita", admitted: false }
// ];
// let admitted = patients.filter((p) => p.admitted === true);
// console.log(admitted);



// Question :- 2?
// const doctors = [
//     {id: 1, name: "Dr, Meena", availableToday: true},
//     {id: 2, name: "Dr, Ali", availableToday: false},
//     {id: 3, name: "Dr, Tara", availableToday: true},
//     {id: 4, name: "Dr, Rohit", availableToday: false},
// ];
// let availableToday = doctors.filter((d) => d.availableToday === true);
// console.log(availableToday);


// Question :- 3?
// const patients = [
//   { id: 1, name: "Dinesh", age: 65 },
//   { id: 2, name: "Sunita", age: 45 },
//   { id: 3, name: "Mahesh", age: 72 },
//   { id: 4, name: "Komal", age: 58 }
// ];
// const age = patients.filter((x) => x.age > 60);
// console.log(age);


// Question :- 4?
// const staff = [
//   { id: 1, name: "Pooja", role: "Nurse" },
//   { id: 2, name: "Raj", role: "Doctor" },
//   { id: 3, name: "Lata", role: "Nurse" },
//   { id: 4, name: "Amit", role: "Receptionist" }
// ];

// let role = staff.filter((x) => x.role === "Nurse")
// console.log(role);


// question :- 5. 
// const patients = [
//   { id: 1, name: "Karan", ward: "ICU" },
//   { id: 2, name: "Seema", ward: "General" },
//   { id: 3, name: "Nitin", ward: "ICU" },
//   { id: 4, name: "Suman", ward: "Private" }
// ];
// const ward = patients.filter((p) => p.ward===ICU);
// console.log(ward);


// question :-6. 
// const doctors = [
//   { id: 1, name: "Dr. Renu", experience: 10 },
//   { id: 2, name: "Dr. Sameer", experience: 3 },
//   { id: 3, name: "Dr. Alok", experience: 8 },
//   { id: 4, name: "Dr. Namrata", experience: 2 }
// ];

// const experience = doctors.filter((d) => d.experience > 5);
// console.log(experience);


// question :-7. 
// const patients = [
//   { id: 1, name: "Aarti", pendingBill: true },
//   { id: 2, name: "Rakesh", pendingBill: false },
//   { id: 3, name: "Deepak", pendingBill: true },
//   { id: 4, name: "Kavita", pendingBill: false }
// ];
// const pendingBill = patients.filter((p) => p.pendingBill ===true);
// console.log(pendingBill);


// question :-8
// const equipment = [
//   { id: 1, name: "ECG Machine", needsMaintenance: true },
//   { id: 2, name: "Ventilator", needsMaintenance: false },
//   { id: 3, name: "Suction Pump", needsMaintenance: true },
//   { id: 4, name: "Ultrasound", needsMaintenance: false }
// ];
// const needsMaintenance = equipment.filter((e) => e.needsMaintenance ===true);
// console.log(needsMaintenance);


// question :-9
// const drivers = [
//   { id: 1, name: "Suraj", onDuty: true },
//   { id: 2, name: "Harish", onDuty: false },
//   { id: 3, name: "Neeraj", onDuty: true },
//   { id: 4, name: "Aakash", onDuty: false }
// ];
// const onDuty = drivers.filter((d) => d.onDuty ===true);
// console.log(onDuty);


// question :-10
// const medicines = [
//   { id: 1, name: "Paracetamol", inStock: false },
//   { id: 2, name: "Amoxicillin", inStock: true },
//   { id: 3, name: "Ibuprofen", inStock: false },
//   { id: 4, name: "Metformin", inStock: true }
// ];
// const inStock  = medicines.filter((m) => m.inStock === true);
// console.log(inStock);

// question :-11
// const employees = [
//   { id: 1, name: "Ravi", onLeave: false },
//   { id: 2, name: "Priya", onLeave: true },
//   { id: 3, name: "Arjun", onLeave: true },
//   { id: 4, name: "Neha", onLeave: false }
// ];
// const onLeave = employees.filter((e) => e.onLeave === true);
// console.log(onLeave);

// question :-12?
// const employees = [
//   { id: 1, name: "Rahul", reviewPending: true },
//   { id: 2, name: "Sneha", reviewPending: false },
//   { id: 3, name: "Imran", reviewPending: true },
//   { id: 4, name: "Ritu", reviewPending: false }
// ];


// 13. Filter employees who joined in the current financial year.
// const employees = [
//   { id: 1, name: "Meera", joiningYear: 2023 },
//   { id: 2, name: "Aakash", joiningYear: 2025 },
//   { id: 3, name: "Suman", joiningYear: 2024 },
//   { id: 4, name: "Nikhil", joiningYear: 2025 }
// ];
// // let joiningYear = employees.filter((e) => e.joiningYear === 2025);
// // console.log(joiningYear);
// const date = new Date().getFullYear();
// let res = employees.filter((e) => e.joiningYear === date);
// console.log(res);



// question :-14?
// const employees = [
//   { id: 1, name: "Tanvi", designation: "Software Engineer" },
//   { id: 2, name: "Rakesh", designation: "HR Manager" },
//   { id: 3, name: "Leena", designation: "Software Engineer" },
//   { id: 4, name: "Abhishek", designation: "QA Analyst" }
// ];
// const designation = employees.filter((x) => x.designation === "Software Engineer");
// console.log(designation);



// question :-15?
// const employees = [
//   { id: 1, name: "Aditya", salary: 75000 },
//   { id: 2, name: "Kiran", salary: 90000 },
//   { id: 3, name: "Divya", salary: 82000 },
//   { id: 4, name: "Manav", salary: 70000 }
// ];
// const salary = employees.filter((emp) => emp.salary > 80000);
// console.log(salary);



// question :-16?
// const doctors = [
//   { id: 1, name: "Dr. Asha", specialty: "Cardiology" },
//   { id: 2, name: "Dr. Vivek", specialty: "Dermatology" },
//   { id: 3, name: "Dr. Neha", specialty: "Cardiology" },
//   { id: 4, name: "Dr. Ravi", specialty: "Neurology" }
// ];
// const specialty = doctors.filter((s) => s.specialty === "Cardiology");
// console.log(specialty);


//question :-17?
// const doctors = [
//   { id: 1, name: "Dr. Sara", rating: 4.8 },
//   { id: 2, name: "Dr. Rohit", rating: 4.2 },
//   { id: 3, name: "Dr. Isha", rating: 4.9 },
//   { id: 4, name: "Dr. Vinay", rating: 4.0 }
// ];
// const rating = doctors.filter((r) => r.rating > 4.5);
// console.log(rating);


//Question :-18?
// const doctors = [
//   { id: 1, name: "Dr. Tanya", onlineConsultation: true },
//   { id: 2, name: "Dr. Imran", onlineConsultation: false },
//   { id: 3, name: "Dr. Farah", onlineConsultation: true },
//   { id: 4, name: "Dr. Kunal", onlineConsultation: false }
// ];

// let offer = doctors.filter((d)=> d.onlineConsultation === true);
// console.log(offer);


//Question :-19?
// const doctors = [
//   { id: 1, name: "Dr. Arya", consultations: 1200 },
//   { id: 2, name: "Dr. Vikas", consultations: 850 },
//   { id: 3, name: "Dr. Sneha", consultations: 1300 },
//   { id: 4, name: "Dr. Raj", consultations: 700 }
// ];
// const consultations = doctors.filter((d) => d.consultations > 1000);
// console.log(consultations);


//Question :-20?
// const doctors = [
//   { id: 1, name: "Dr. Mehul", city: "Mumbai" },
//   { id: 2, name: "Dr. Nandita", city: "Kolkata" },
//   { id: 3, name: "Dr. Dev", city: "Kolkata" },
//   { id: 4, name: "Dr. Anu", city: "Delhi" }
// ];
// const city = doctors.filter((c) => c.city === "Kolkata");
// console.log(city);


//Question :-21?
// const products = [
//   { id: 1, name: "Pen", price: 50 },
//   { id: 2, name: "Notebook", price: 250 },
//   { id: 3, name: "Power Bank", price: 999 },
//   { id: 4, name: "USB Cable", price: 300 }
// ];
// const price = products.filter((p) => p.price < 500);
// console.log(price);


//Question :-22?
// const items = [
//   { id: 1, name: "Shirt", discount: 25 },
//   { id: 2, name: "Jeans", discount: 15 },
//   { id: 3, name: "Shoes", discount: 30 },
//   { id: 4, name: "Cap", discount: 10 }
// ];
// const discount = items.filter((i) => i.discount > 20);
// console.log(discount);



//Question :- 23?
// const inventory = [
//   { id: 1, name: "Tablet", inStock: true },
//   { id: 2, name: "Laptop", inStock: false },
//   { id: 3, name: "Headphones", inStock: false },
//   { id: 4, name: "Charger", inStock: true }
// ];
// const stock = inventory.filter((i) => i.instock === false);
// console.log(stock);


//Question :- 24?
// const catalog = [
//   { id: 1, name: "TV", category: "Electronics" },
//   { id: 2, name: "Sofa", category: "Furniture" },
//   { id: 3, name: "Washing Machine", category: "Electronics" },
//   { id: 4, name: "Table", category: "Furniture" }
// ];
// const category = catalog.filter((c) => c.category === "Electronics");
// console.log(category);



//Question :- 25?
// const items = [
//   { id: 1, name: "Books", freeShipping: true },
//   { id: 2, name: "Stationery", freeShipping: false },
//   { id: 3, name: "Smartphone", freeShipping: true },
//   { id: 4, name: "Speaker", freeShipping: false }
// ];
// const freeShipping = items.filter((i) => i.freeShipping === true);
// console.log(freeShipping);


//Question :- 26?
// const students = [
//   { id: 1, name: "Ankit", courseCompleted: true },
//   { id: 2, name: "Divya", courseCompleted: false },
//   { id: 3, name: "Rajesh", courseCompleted: true },
//   { id: 4, name: "Kriti", courseCompleted: false }
// ];

// const courseCompleted = students.filter((c) => c.courseCompleted === true);
// console.log(courseCompleted);


//Question :- 27?
// const courses = [
//   { id: 1, name: "Full Stack Dev", duration: 12 },
//   { id: 2, name: "Data Entry", duration: 3 },
//   { id: 3, name: "AI & ML", duration: 8 },
//   { id: 4, name: "Tally", duration: 4 }
// ];

// const duration = courses.filter((c) => c.duration < 6);
// console.log(duration);


//Question :- 28?
// const instructor =  [
//  { id: 1, name: "Ritu", active: true },
//   { id: 2, name: "Adil", active: false },
//   { id: 3, name: "Neha", active: true },
//   { id: 4, name: "Mohit", active: false }
// ];
// let active = instructor.filter((i) => i.active === true);
// console.log(active);


//Question :- 29?
// const students = [
//   { id: 1, name: "Shreya", attendance: 80 },
//   { id: 2, name: "Aman", attendance: 60 },
//   { id: 3, name: "Bhavya", attendance: 70 },
//   { id: 4, name: "Punit", attendance: 90 }
// ];
// const attendance = students.filter((s) => s.attendance < 75);
// console.log(attendance);



//Question :- 30?
// const students = [
//   { id: 1, name: "Tanmay", course: "JavaScript" },
//   { id: 2, name: "Ragini", course: "Python" },
//   { id: 3, name: "Harsh", course: "Python" },
//   { id: 4, name: "Mehul", course: "Java" }
// ];
// let course = students.filter((s) => s.course === "Python");
// console.log(course);

//Question :- 31?
// const users = [
//   { id: 1, name: "Nikhil", emailVerified: true },
//   { id: 2, name: "Sana", emailVerified: false },
//   { id: 3, name: "Alok", emailVerified: true },
//   { id: 4, name: "Gauri", emailVerified: false }
// ];

// let emailVerified = users.filter((e) => e.emailVerified === true);
// console.log(emailVerified);


//Question :- 32?
// const sessions = [
//   { id: 1, topic: "React Basics", completed: true },
//   { id: 2, topic: "Redux", completed: false },
//   { id: 3, topic: "Node.js", completed: true },
//   { id: 4, topic: "MongoDB", completed: false }
// ];
// let completed = sessions.filter((s) => s.completed === true);
// console.log(completed);


//Question :- 33?
// const employees = [
//   { id: 1, name: "Varun", contractType: "Permanent" },
//   { id: 2, name: "Manasi", contractType: "Freelancer" },
//   { id: 3, name: "Rishabh", contractType: "Freelancer" },
//   { id: 4, name: "Neelam", contractType: "Intern" }
// ];

// let contractType = employees.filter((e) => e.contractType === "Freelancer");
// console.log(contractType);



//Question :- 34?
// const students = [
//   { id: 1, name: "Ishita", pendingAssignments: true },
//   { id: 2, name: "Raghav", pendingAssignments: false },
//   { id: 3, name: "Nina", pendingAssignments: true },
//   { id: 4, name: "Sarthak", pendingAssignments: false }
// ];
// let pendingAssignments = students.filter((s) => s.pendingAssignments === true);
// console.log(pendingAssignments);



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

// const lectures = [
//   { id: 1, title: "Submit Resume", dueDate: "2025-05-23" },
//   { id: 2, title: "Attend Seminar", dueDate: "2025-08-25" },
//   { id: 3, title: "Project Meeting", dueDate: "2025-10-22" },
//   { id: 4, title: "Course Signup", dueDate: "2025-08-28" }
// ];
// const res = lectures.filter((l) => {
//     let currdate = new Date().toISOString().split("T")[0];
//     return l.dueDate < currdate;
// });
// console.log(res);


// 37. Filter students whose registration date is in March 2025.
// const lectures = [
//   { id: 1, name: "Neha", registeredOn: "2025-03-15" },
//   { id: 2, name: "Amit", registeredOn: "2025-04-01" },
//   { id: 3, name: "Tanvi", registeredOn: "2025-03-28" },
//   { id: 4, name: "Rohan", registeredOn: "2025-02-27" },
// ];
// const res = lectures.filter((l) => l.registeredOn.slice(0, 7) === "2025-03");
// console.log(res);


// 38. Filter subscriptions that are going to expire within the next 7 days from "2025-04-23".
// const subscriptions = [
//   { id: 1, user: "Kiran", expiresOn: "2025-04-24" },
//   { id: 2, user: "Rajat", expiresOn: "2025-04-30" },
//   { id: 3, user: "Simran", expiresOn: "2025-05-02" },
//   { id: 4, user: "Ajay", expiresOn: "2025-04-23" },
//   { id: 5, user: "Rohan", expiresOn: "2025-05-23" },
//   { id: 6, user: "Nayan", expiresOn: "2025-04-28" }
// ];
// // let refdate = new Date("2025-04-23");
// // let newdate = new Date("2025-04-30");
// // let difference = (newdate - refdate)/(1000*60*60*24);
// // console.log(difference);

// const valid = subscriptions.filter((s) => {
//     let refdate = new Date("2025-04-23");
//     let newdate = new Date(s.expiresOn);
//     let difference = (newdate - refdate)/(1000*60*60*24);
//     return difference >= 0 && difference <= 7;
// }).map((x) => x.user);

// console.log(valid);


//39. Filter events that are scheduled on weekends.
// const events = [
//   { id: 1, name: "Workshop", date: "2025-04-26" }, // Saturday
//   { id: 2, name: "Hackathon", date: "2025-04-27" }, // Sunday
//   { id: 3, name: "Seminar", date: "2025-04-25" }, // Friday
//   { id: 4, name: "Webinar", date: "2025-04-28" }  // Monday
// ];
// // let refdate = new Date().getDay();
// // console.log(refdate);

// let weekendevents = events.filter((e) => {
//    return new Date(e.date).getDay() === 0 || new Date(e.date).getDay() === 6;
// }).map((x) => x.name);
// console.log(weekendevents);


// 40. Filter employees Names who joined the company after 1st July 2025.
// const employees = [
//   { id: 1, name: "Isha", joinedOn: "2025-12-31" },
//   { id: 2, name: "Arjun", joinedOn: "2025-01-10" },
//   { id: 3, name: "Sneha", joinedOn: "2024-11-15" },
//   { id: 4, name: "Dev", joinedOn: "2025-02-01" }
// ];


// const afterdate = employees.filter((e) =>  e.joinedOn > "2025-07-01").map((x) => x.name);
// console.log(afterdate);


// 41.Find usernames containing "dev" (case-insensitive):
// const users = ["Devraj", "Ravi", "kdev007", "Deval", "Amit"];
// let devusers = users.filter((u) => u.toLowerCase().includes("dev"));
// console.log(devusers);


// 42. Find which employees have completed 1 year or more from their joining date:
// const employees = [
//   { name: "Ravi", joinedOn: "2025-09-15" },
//   { name: "Sneha", joinedOn: "2026-010-09" },
//   { name: "Ayan", joinedOn: "2027-11-01" }
// ];
// let refdate = new Date("2025-04-23");
// let newdate = new Date("2026-04-23");
// let difference = (newdate - refdate)/(1000*60*60*24);
// console.log(difference);

// const completed = employees.filter((e) =>{
//     let refdate = new Date("2025-08-21");
//     let newdate = new Date(e.joinedOn);
// let difference = (newdate - refdate)/(1000*60*60*24);
// return difference >= 365;
// });
// console.log(completed);



// 44.Filter employees who joined within the last 30 days from "2025-07-10":
// const employees = [
//   { name: "Amit", joinedOn: "2025-07-01" },
//   { name: "Kajal", joinedOn: "2025-05-15" },
//   { name: "Raj", joinedOn: "2025-06-05" }
// ];
// const joineddate = employees.filter((e) => {
//     let refdate = new Date("2025-07-01");
//     let newdate = new Date(e.joinedOn);
//     let diff = (refdate - newdate)/(1000*60*60*24);
//     return diff <= 30;
// });
// console.log(joineddate);


// 45. Find employees whose probation is ending in the next 7 days (3-month probation):

// const hires = [
//   { name: "Isha", joinedOn: "2025-08-22" },
//   { name: "Tapan", joinedOn: "2025-11-21" },
//   { name: "Mira", joinedOn: "2025-12-27" },
//   { name: "Payal", joinedOn: "2025-12-27" }
// ];

// const endingprobation = hires.filter((h) => {
//  let refdate = new Date("2025-08-21");
//  let newdate = new Date(h.joinedOn);
//  let diff = (newdate-refdate)/(1000*60*60*24);
//  return diff <= 90;
// });
// console.log(endingprobation);




// 46.Count employees whose tenure is more than 2 years:
// const employees = [
//   { name: "Kriti", joinedOn: "2027-09-01" },
//   { name: "Dev", joinedOn: "2022-03-12" },
//   { name: "Ayan", joinedOn: "2028-06-10" }
// ];
// const completed = employees.filter((e) =>{
//     let refdate = new Date("2025-08-21");
//     let newdate = new Date(e.joinedOn);
// let difference = (newdate - refdate)/(1000*60*60*24);
// return difference >= 730;
// });
// console.log(completed);

// 47.Get names of employees who are currently on notice period (notice period = 60 days)
// const employees = [
//   { name: "Neeraj", lastWorkingDay: "2025-08-23" },
//   { name: "Vivek", lastWorkingDay: "2025-11-25" },
//   { name: "Divya", lastWorkingDay: "2025-09-01" },
//   { name: "vinay", lastWorkingDay: "2025-12-01" }
// ];
// const noticeperiod = employees.filter((e) => {
//  let refdate = new Date("2025-08-21");
//  let newdate = new Date(e.lastWorkingDay);
//  let diff = (newdate-refdate)/(1000*60*60*24);
//  return diff <= 60;
// });
// console.log(noticeperiod);


// 43.Count how many appointments are scheduled in the evening (after 6PM):
// const schedule = [
//   { patient: "Ram", datetime: "2025-07-10T18:30:00" },
//   { patient: "Shyam", datetime: "2025-07-10T16:00:00" },
//   { patient: "Meena", datetime: "2025-07-10T20:00:00" }
// ];
// // let reftime = new Date();
// // console.log(reftime); 
// //  reftime = reftime.toISOString();
// //  console.log(reftime);
// //   reftime = reftime.slice(11, 19);
// //  console.log(reftime);

// const appointments = schedule.filter((s) => {
//     let reftime = new Date("2025-08-21").to.slice(11,19);
//     let newtime = new Date(s.datetime);
//     return reftime > newtime;

// })


// 45. Find employees whose probation is ending in the next 7 days (3-month probation):

// const hires = [
//   { name: "Isha", joinedOn: "2025-08-22" },
//   { name: "Tapan", joinedOn: "2025-11-21" },
//   { name: "Mira", joinedOn: "2025-12-27" },
//   { name: "Payal", joinedOn: "2025-12-27" }
// ];

// const endingprobation = hires.filter((h) => {
//  let refdate = new Date("2025-08-21");
//  let newdate = new Date(h.joinedOn);
//  let diff = (newdate-refdate)/(1000*60*60*24);
//  return diff <= 90;
// });
// console.log(endingprobation);


// const date = new Date().getFullYear();
// console.log(date);





