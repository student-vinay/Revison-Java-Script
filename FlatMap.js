// const patients = [ 
//   { name: "John", meds: ["Paracetamol", "Ibuprofen"] }, 
//   { name: "Alice", meds: ["Amoxicillin"] } 
// ]; 
// const allmeds = patients.flatMap((p) => p.meds);
// console.log(allmeds);


// const patients = [
//     {name: "Amit", contacts:["9460", "9829"]},
//     {name: "Neha", contacts:[ "9999"]},
// ];
// const contacts = patients.flatMap((p)=> p.contacts).map((p) =>`91 ${p}`);
// console.log(contacts);


// const departments = [ 
//   { name: "Cardio", tests: ["ECG", "Echo"] }, 
//   { name: "Neuro", tests: ["EEG", "MRI"] } 
// ]; 
// const alltests = departments.flatMap((d) => d.tests);
// console.log(alltests);



// const variants = [ 
//   { name: "T-shirt", sizes: ["S", "M", "L"] }, 
//   { name: "Jeans", sizes: ["M", "L"] }]; 
// const allsizes = [...new Set(variants.flatMap((v) => v.sizes))];
// console.log(allsizes);

// const sessions = [ 
//   { user: "A", cart: ["Phone", "Cover"] }, 
//   { user: "B", cart: ["Laptop", "Cover"] }, ]; 
// const allcart = [...new Set(sessions.flatMap((s) => s.cart))];
// console.log(allcart);
 


// multi arrays flatmap
// const courses = [ 
//   { 
//     name: "Science", 
//     modules: ["Physics", "Chemistry", 

//       [[["English", "Hindi"]]], 

//       ["Maths", "English", [["Hindi", "Bio", "Sanskrit"], ["Social Science"]]]] }, 

//   { name: "Math", 
//     modules: [ 
//       "Algebra", 
//       "Calculus", 
//       ["politics"], 
//       ["Economy", "History"], 
//       ["Information Technology", "Computer Science", ["Home Science"]], 
//       [[["English", "Hindi"], ["Gujarati", "Kanada"], ["Bhojpuri"]]]] }]; 

// const modules = [...new Set(courses.map((c) => c.modules).flat(Infinity))]; 
// console.log(modules); 







 
