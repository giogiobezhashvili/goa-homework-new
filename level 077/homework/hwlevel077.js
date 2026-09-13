// 1
let number = Math.ceil(Math.random() * 7)
if (number === 1){
    console.log('ორშაბათი')
}else if (number === 2) {
    console.log('სამშაბათი');
}else if (number === 3) {
    console.log('ოთხშაბათი');
}else if (number === 4) {
    console.log('ხუთშაბათი');
}else if (number === 5) {
    console.log('პარასკევი');
}else if (number === 6) {
    console.log('შაბათი');
}else if (number === 7) {
    console.log('კვირა');
}
console.log("------------------2----------------");

// 2
let score = 90

if  (score > 90) {
    console.log("perfect");
}else if (score > 60) {
    console.log("decent");   
}else {
    console.log("fired😡😡😡")
}

console.log("------------------3----------------");

// 3

let numberFirst =  0


if (numberFirst <= 0) {
    console.log("ნული");
}else if (numberFirst % 2 === 0){
    console.log('ლუწია');
}else{
    console.log('კენტია');
}


console.log("------------------4----------------");

let number1 = 6
let number2 = 5
let number3 = 4

if (number1 === number2  && number1 === number3 && number2 === number3) {
    console.log('ტოლია')
}else if (number1 > number2 && number1 > number3){
    console.log(number1);
}else if (number2 > number1 && number2 > number3){
    console.log(number2);
}else{
    console.log(number3);
}


