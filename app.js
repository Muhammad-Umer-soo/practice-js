// var name = "Ahmed";
// var age = 25;
// alert(name);
// console.log(name);
// alert(age);
// console.log(age);
// var name = "Siraj";
// var age = 19;
// alert(name);
// console.log(name);
// alert(age);
// console.log(age);
// var My_name = "Umer";
// var myName = "Ahmed";
// var My$Name = "Ali";
// var my name=''
// var myname=''

// var counter = 1;
// console.log(counter);
// console.log(++counter);
// console.log(++counter);
// console.log(++counter);
// console.log(++counter);
// console.log(++counter);
// console.log(++counter);
// console.log(++counter);
// console.log(++counter);
// console.log(++counter);
// console.log(--counter);
// console.log(--counter);
// console.log(--counter);
// console.log(--counter);
// console.log(--counter);
// console.log(--counter);
// console.log(--counter);
// console.log(--counter);
// console.log(--counter);
// console.log(--counter);

// var num = +prompt("Enter any Number");
// if (num % 2 == 0) {
//   alert("number is even");
// } else {
//   alert("number is not even");
// }

var year = prompt(
  "Enter your Birth year"
);
year = 2025 - parseInt(year);
var result = document.getElementById("result");
if (year >= 18) {
  result.textContent = "You are Adult";
} else {
  result.textContent = "You are not Adult";
}

