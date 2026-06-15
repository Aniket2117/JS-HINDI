
let myDate = new Date(); 
// console.log(myDate);
//  //2026-06-14T04:27:05.442Z
// console.log(myDate.toString());
// //Sun Jun 14 2026 09:57:05 GMT+0530 (India Standard Time) 
// console.log(myDate.toDateString());
// //Sun Jun 14 2026
// console.log(myDate.toISOString());
// //2026-06-14T04:27:05.442Z 
// console.log(myDate.toJSON()); 
// //2026-06-14T04:27:05.442Z
// console.log(myDate.toLocaleDateString());
// //14/6/2026
// console.log(myDate.toLocaleString());
// //14/6/2026, 9:57:05 am
// console.log(myDate.toTimeString()); 
// //09:57:05 GMT+0530 (India Standard Time)
// console.log(myDate.toUTCString());
// //Sun, 14 Jun 2026 04:27:05 GMT
 


// let myCreateddate = new Date(2003, 6, 21)
// let myCreateddate = new Date(2003, 6, 21, 5, 5)
// let myCreateddate = new Date("2023-01-14")
let myCreateddate = new Date("01-14-2024")
// console.log(myCreateddate.toLocaleString());

let myTimeStamp = Date.now()
console.log(myTimeStamp);
console.log(myCreateddate.getTime());

let newDate = new Date()
console.log(newDate);
console.log(newDate.getMonth() + 1);
console.log(newDate.getDay());

newDate.toLocaleString('default',{
    weekday: "long",
})