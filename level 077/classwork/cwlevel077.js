
// 1

let num = Math.floor(Math.random()*10)+1

if (num % 2 === 0) {
    console.log("ლუწია");
}else{
    console.log("კენტია");
}


// 2

let age = prompt("enter your age:")

if (age <= 13){
    console.log("ბავშვი");
} else if (age <= 17) {
    console.log("თინეიჯერი");
}else {
    console.log("ზრდასრული");
}

// 3

let userName = "admin"
let password = "1234"

if (userName == "admin"  &&  password == "1234") {
    console.log("გილოცავთ თქვენ მოიგეთ 1000 robux");
}else{
    console.log("თავიდან სცადე");
}