//Question - 1?
// ['Math101', 'Eng102'] → ['COURSE: Math101', 'COURSE: Eng102']
// const courses = ['Math101', 'Eng102'];
// let ans = courses.map((c) => `COURSE: ${c}`);
// console.log(ans);



//Question - 2?
//  ['Rahul Sharma', 'Anita Das'] → ['rahul.sharma', 'anita.das']
// const names = ['Rahul Sharma', 'Anita Das'];
// let ans = names.map((n) => n.toLowerCase().replace(" ", "."));
// console.log(ans);


//Question - 3?
//  ['Lesson 1', 'Lesson 2'] → [{ lesson: 'Lesson 1', completed: false }, { lesson: 'Lesson 2', completed: false }]
// const lessons = ['Lesson 1', 'Lesson 2'];
// let ans = lessons.map((l) => `{Lesson: ${l} completed: false}`);
// console.log(ans);


//Question - 4?
// ['Digital Marketing', 'Finance Basics'] → ['Digital Marketing - Certified', 'Finance Basics - Certified']
// const courses = ['Digital marketong', 'Finance Basics'];
// let ans = courses.map((c) => ` ${c}-certified`);

// console.log(ans);


//Questions :-5?
// [65, 45, 30] → ['Pass', 'Pass', 'Fail']

//  let arr = [65, 45, 30];
//  let ans = arr.map((s) => s > 30 ? 'Pass' : 'Fail');
//  console.log(ans);


//Question :-6?
//  [100, 200, 500] → [118, 236, 590]

// let arr = [100, 200, 500];
// let ans = arr.map(s => s + s * 18/100 );
// console.log(ans);



//Question :-7?
//  ['A123', 'B456'] → ['SKU-A123', 'SKU-B456']
//  const courses = ['A123', 'B456'];
// let ans = courses.map((c) => `SKU-${c}`);
// console.log(ans);



//Question :-8?
//  ['Mouse', 'Keyboard'] → [{ item: 'Mouse', quantity: 1 }, { item: 'Keyboard', quantity: 1 }]
// const items = ['Mouse', 'Keyboard'];
// let ans  = items.map((i) => `item: ${i} quantity: 1`);
// console.log(ans);


//Questions :-9?
// ['Item1', 'Item2'] → [{ name: 'Item1', available: true }, { name: 'Item2', available: true }]
// const items = ['Item1', 'Item2'];
// let ans = items.map((i) => `{name: ${i} available: true}`);
// console.log(ans);


//Question :-10?
// [499, 899] → ['Price: ₹499', 'Price: ₹899']
// const arr = [499, 899];
// let ans = arr.map((a) => `Price: ₹${a}`);
// console.log(ans);


//Question :- 11?
//  ['Amit', 'Neha'] → ['Amit - 2020', 'Neha - 2020']
// const name = ['Amit', 'Neha'];
//  let ans = name.map((a) => ` ${a}-2020`);
//  console.log(ans);



//Question :- 12?
//  ['Raj Verma', 'Kavita Rai'] → ['raj.verma@univ.com', 'kavita.rai@univ.com']
// const mails = ['Raj Verma', 'Kavita Rai'];
// let ans = mails.map((m) => `${m.toLowerCase().replace(" ", ".")}@univ.com`);
// console.log(ans);


//Questions :- 13?
//  ['history', 'geography'] → ['HISTORY', 'GEOGRAPHY']
// const name = ['history', 'geography'];
// let ans = name.map((a) => a.toUpperCase());
// console.log(ans);

// Questions :-14?
//  [101, 102] → ['Roll#101', 'Roll#102']
// const num = [101, 102];
// let ans = num.map((n) => `Roll#${n}`);
// console.log(ans);


// Questions :-15?
// ['S1', 'S2'] → [{ id: 'S1', section: 'A' }, { id: 'S2', section: 'A' }]
// const courseid = ['S1', 'S2'];
//     let ans = courseid.map((c) => `id: ${c} section: 'A'`);
//     console.log(ans);



//Question :- 16?
//  ['Lead1', 'Lead2'] → [{ name: 'Lead1', status: 'new' }, { name: 'Lead2', status: 'new' }]
// const name = ['Lead1', 'Lead2'];
// let ans = name.map((n) => `name: ${n} status: 'new'`);
//    console.log(ans);


// Question :- 17?
//  ['reliance', 'tcs'] → ['Reliance', 'Tcs']
// const arr =  ['reliance', 'tcs'];
// let ans = arr.map((a) => a[0].toUpperCase() + a.slice(1));
// console.log(ans);



//Question :- 18?
//  ['C01', 'C02'] → ['CLIENT-C01', 'CLIENT-C02']
// const num = ['C01', 'C02'];
// let ans = num.map((n) => `CLIENT-${n}`);
// console.log(ans);

//Question :- 19?
// ['Client A', 'Client B'] → [{ name: 'Client A', rep: 'Unassigned' }, { name: 'Client B', rep: 'Unassigned' }]
// const name = ['Client A', 'Client B'];
// let ans = name.map((n) => `name: 'Client A'${n}'Unassigned'`);
// console.log(ans);


//Question :- 20?
//  [301, 302] → ['/invoices/301.pdf', '/invoices/302.pdf']
// const pdf = [301, 302];
// let ans = pdf.map((n) => `/invoices/${n}.pdf`);
// console.log(ans);


//Question :- 21?
//  ['John', 'Mira'] → ['John - Sales', 'Mira - Sales']

// const name = ['John', 'Mira'];
//  let ans = name.map((n) => `${n} - Sales`);
//  console.log(ans);


//Question :- 22?
//  ['EMP001', 'EMP002'] → ['001', '002']
// const num = ['EMP001', 'EMP002'];
// let ans = num.map((a)=> a.slice(3,6) );
// console.log(ans);



//Question :- 23?
//  ['Rita Kumar', 'Anil Roy'] → ['rita.kumar@company.com', 'anil.roy@company.com']

// const name = ['Rita Kumar', 'Anil Roy'];
//   let ans = name.map((a) => `${a.toLowerCase().replace(" ", ".")}@company.com`);
//  console.log(ans);




//Question :- 24?
//  [45000, 52000] → ['₹45000', '₹52000']
// const num = [45000, 52000];
// let ans = num.map((n) => `₹${n}`);
// console.log(ans);


//Question :- 25?
//  ['Ankita', 'Suraj'] → [{ name: 'Ankita', status: 'active' }, { name: 'Suraj', status: 'active' }]
// const name = ['Ankita', 'Suraj'];
// let ans = name.map((n) => `name: ${n} status: 'active'`);
//  console.log(ans);


//Question :- 26?
//  ['Green Villa', 'Oak Tower'] → ['Green Villa - Apartment', 'Oak Tower - Apartment']
// const name = ['Green Villa', 'Oak Tower'];
//  let ans = name.map((n) => ` ${n} - Apartment `);
//  console.log(ans);



//Question :- 27?
//  [15000, 20000] → ['₹15000/month', '₹20000/month']
// const name = [15000, 20000];
//  let ans = name.map((n) => ` ₹${n}/month `);
//  console.log(ans);


//Question :- 28?
//  ['Flat 1', 'Flat 2'] → [{ name: 'Flat 1', furnished: false }, { name: 'Flat 2', furnished: false }]
// const arr = ['Flat 1', 'Flat 2'];
//  let ans = arr.map((n) => `name: ${n} furnished: false`);
//  console.log(ans);


//Question :- 29?
//  ['P001', 'P002'] → ['/properties/P001', '/properties/P002']
// const arr = ['P001', 'P002'];
//  let ans = arr.map((n) => `/properties/${n}`);
//  console.log(ans);


//Question :- 30?
// ['Unit A', 'Unit B'] → ['Unit A - Available from 1st May', 'Unit B - Available from 1st May']
// const arr = ['Unit A', 'Unit B'] ;
//  let ans = arr.map((n) => `${n} - Available from 1st May`);
//  console.log(ans);


//Question :- 31?
//['TR123', 'TR456'] → ['Tracking: TR123', 'Tracking: TR456']
//  const arr = ['Unit A', 'Unit B'] ;
//   let ans = arr.map((n) => `Tracking: ${n}`);
//   console.log(ans);


//Question :- 32?
// [1001, 1002] → [{ id: 1001, status: 'Pending' }, { id: 1002, status: 'Pending' }]
//  const arr = ['Unit A', 'Unit B'] ;
//   let ans = arr.map((n) => `id: ${n} status: 'Pending'`);
//   console.log(ans);


//Question :- 33?
//  ['Order A', 'Order B'] → ['Order A - North Zone', 'Order B - North Zone']
//   const arr = ['Order A', 'Order B'];
//    let ans = arr.map((n) => ` ${n} - North Zone`);
//    console.log(ans);



//Question :- 34?
//  [2, 4] → ['2 days', '4 days']
//   const arr = [2, 4];
//    let ans = arr.map((n) => ` ${n} days`);
//    console.log(ans);

//Question :- 35?
// ['SHIP001', 'SHIP002'] → ['/track/SHIP001', '/track/SHIP002']
//   const arr = ['SHIP001', 'SHIP002'];
//    let ans = arr.map((n) => ` /track/${n}`);
//    console.log(ans);


//Question - 36?
// [0, 1, 0] → [false, true, false]
// const numbers = [0, 1, 0];
// let ans = numbers.map((n) => n === 1 ? "True" : "False" );
// console.log(ans);


//Question - 37?
// ['alpha', 'beta'] → ['Alpha', 'Beta']
// const arr = ['alpha', 'beta'];
// let ans = arr.map((a) => a[0].toUpperCase() + a.slice(1));
// console.log(ans);


//Question :- 38?
// ['a', 'b'] → ['0: a', '1: b']
//  const letters = ['a', 'b'];
//  let ans = letters.map((x, index) => `${index}:${x}`);
//  console.log(ans);




//Question :- 39?
//  ['1234567890', '9876543210'] → ['+91-1234567890', '+91-9876543210']
//   const arr = ['1234567890', '9876543210'];
//    let ans = arr.map((n) => ` +91-${n}`);
//    console.log(ans);



//Question :- 40?
//  ['Red Shirt', 'Blue Jeans'] → ['red-shirt', 'blue-jeans']
//   const arr = ['Red Shirt', 'Blue Jeans'];
//   let ans = arr.map((a) => a.toLowerCase().replace(" ", "-"));
//   console.log(ans);