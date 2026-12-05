let arr = [1,2,3,4,32,432,940]


arr.forEach((num) => {
    console.log(num);
})

let arrs = [20,30,40,50,203,204,452]
arrs.forEach((num, ind) => {
    console.log(`this is your num:${num} an this his index:${ind}`);
})



let names = ["giorgi", "ana", "nino", "alexander", "mariam"];


console.log(names.filter(function(name) {
    return name.length >= 6
}));



let nums = [1, 2, 3, 4, 5];


console.log(nums.reduce(function(num,item) {
    return num + item
}));



let fruits = ["apple", "kiwi", "banana", "pear", "plum"];


console.log(fruits.findIndex(function(fruit) {
    return fruit.length <= 5;
}));

