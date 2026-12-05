// 1


for (let i = 4; i < 10; i++){
    console.log(i); 
}
console.log("_________________________");

for (let i = 5; i < 15; i += 2){
    console.log(i); 
}
console.log("_________________________");

for (let i = 10; i < 21; i+=3){
    console.log(i); 
}
console.log("_________________________");

for (let i = 14; i < 64; i+=4){
    console.log(i); 
}
console.log("_________________________");
for (let i = 64; i < 120; i+=5){
    console.log(i); 
}

// 2
const cp = "gio1234"
let attm = 0 


while (attm < 3){
    const passent = prompt("შეიყვანე პაროლი")

    if (passent === cp){
        console.log("სწორი პაროლია")
        break
    }
    attm++
    console.log(`არასწორი პაროლია დარჩენილი გაქვს ${3 - attm} ცდა`);
    
    if (attm === 3){
        console.log("ცდები ამოიწურა. ნახვამდის!");
    }


}


let num = 4;
do {
  console.log(num);
  num += 2;
} while (num <= 10);



