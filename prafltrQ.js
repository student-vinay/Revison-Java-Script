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
// const res1 = branchA.filter((x) => !branchB.some((y) => x.id === y.id));
// // console.log(res1);
// let ans = [...res1, ...branchB];
// console.log(ans);


// const branchA = [
//     {id: 1, name: "mr. sharma"},
//     {id: 2, name: "mr. verma"},
//     {id: 3, name: "mr. mehta"},
//     {id: 4, name: "mr. mehta"},
//     {id: 5, name: "mr. mehta"},
// ];

// const branchB = [
//     {id: 3, name: "mr. mehta"},
//     {id: 4, name: "mr. verma"},
//     {id: 5, name: "mr. gupta"},
    
// ];

// const branchC = [
//     {id: 3, name: "mr. mehta"},
//     {id: 4, name: "mr. verma"},
//     {id: 5, name: "mr. gupta"},
//     {id: 3, name: "mr. khan"},
// ];
// const res1 = branchA.filter((x) => branchB.some((y) => x.id === y.id));
// const ans = res1.filter((x) => branchC.some((y) => x.id === y.id));

// // console.log(res1);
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
//     {id: 3, name: "mr. gupta"},
// ];
// const res1 = branchA.filter((x) => branchB.some((y) => x.id === y.id));
// // const res2 = branchB.filter((x) => branchA.some((y) => x.id === y.id));
// console.log(res1);
// // console.log(res2);


// const doctors = [{ name: 'Dr. Ajay' }, { name: 'Dr. Neha' }]; 
// const doctor = doctors.find(d => d.name === 'Dr. Neha'); 
//   console.log(doctor);

//   const patients = [{ admitted: true }, { admitted: true }]; 
// const allAdmitted = patients.every(p => p.admitted); 
//   console.log(allAdmitted);
  