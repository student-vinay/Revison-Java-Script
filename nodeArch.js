// // function timetakingfunction()
// // {
// //     setTimeout(() => {
// //         console.log("callback queue me jane wala phela function");
// //     }, 3000);
// // }
// // function abc()
// // {
// //     console.log("stack me jane wala phela function");
// // }
// // console.log("hello");
// // abc();
// // console.log("hello2");
// // timetakingfunction();
// // console.log("hello3");

// function fgh()
// {
//     setTimeout(() => {
//         console.log("callback queue me fgh ka swagat hai");
//     }, 5000);
// }
// function shadi()
// {
//     setTimeout(() => {
//         console.log("shadi ho gyi");
//     }, 12000);
// }
// function timetakingfunction()
// {
//     setTimeout(() => {
//         console.log("callback queue me jane wala phela function");
//         fgh();
//     }, 5000);
// }
// function def()
// {
//     setTimeout(() => {
//         console.log("me function def hoon");
//     }, 1000); 
// }
// function abc()
// {
//     console.log("stack me jane wala phela function");
//     def();
//     console.log("abc stack se release ho gaya");
// }
// console.log("hello");
// abc();
// console.log("hello2");
// timetakingfunction();
// console.log("hello after timetaking function");
// shadi();
// console.log("hello3");



