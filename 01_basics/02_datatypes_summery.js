// there are two types of datatypes 
// primitive 
// non-primitive

// primitive
// 7 types of primitive : string, Number, Boolen, Null, Undefined, Symbol, BigInt

const score = 100 //Number
const scoreValue = 100.3 // Number(decimal)
const isLoggedIn= false // Boolen
const outsideTemp = null //Null
let userEmail; // Undefined
const id = Symbol('123') 
const anotherid = Symbol('123') 
console.log(id === anotherid);

const heros = ["Aniket","Amitab","Soumya"]
let myObj = {
    name : "Pinaki",
    age : 29,
}

const myFunction = function () {
    console.log("Hello World");    
}

// Reference type/ non-primitive
// Array, Objects, Functions

// Stack (Primitive) All the premitive values are stored in stack 
// and if we want to take anything from stack then it gives a duplicate of a value

// Heap (Non-Primitive) All the non-premitive values are stored in Heap 
// and if we want to take anything from heap it will give reference of a value

let myName = "AniketM"

let anothername = myName
anothername = "jaga"

console.log(anothername);
console.log(myName);

let userOne = {
    email : "user@google.com",
    upi : "user.upl",
}

let userTwo = userOne

userTwo.email = "user2@google.com"

console.log(userOne.email);
console.log(userTwo.email);
