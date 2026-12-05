// 1

function greet(name = "stranger"){
    console.log(`Hello ${name}`)
}


greet("giorgi")


// 2

function double(num) {
    console.log(num ** 2);
}


double(10)

// 3

function checkOdd(number) {
    if (number % 2 == 0) {
        return 'ლუწია'
    }else{ 
        return 'კენტია'
    }
}



console.log(checkOdd(3));


// 4


function  BMI(heigh ,weight) {
    console.log(weight / height ** 2);
}
BMI(170, 60)
