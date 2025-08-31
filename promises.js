// function c() {
//     return new Promise((resolve, reject) =>{
//         setTimeout(() => {
//             console.log("c khatam hua");
//             resolve();
//         }, 3000);
//     });
// }
// function cpp() {
//     return new Promise((resolve, reject) =>{
//         setTimeout(() => {
//             console.log("cpp khatam hua");
//             resolve();
//         }, 5000);
//     });
// }
// function html() {
//     return new Promise((resolve, reject) =>{
//         setTimeout(() => {
//             console.log("html khatam hua");
//             reject("due to internal error");
//         }, 2000);
//     });
// }
// c().then(() => {
//     cpp();
// })
// .then(() => html())
// .catch((e) => console.log("error secuired:", e))
// .finally(console.log("sab khatam ho gaya"));



function c(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("c khatam hua");
            resolve();
        }, 3000);
    });
}

function cpp(){
    return new Promise ((resolve, reject) =>{
        setTimeout(() => {
            console.log("cpp khatam hua");
            resolve();
        }, 5000);
    });
}


function html(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("html khatam hua");
            resolve();
        }, 2000);
    })
}

c().then(() => {
    cpp();
}).then(() => html())
.catch((e) => console.log("error occured:" , e))
.finally(console.log("sab kuch khatam ho gaya 😢"));