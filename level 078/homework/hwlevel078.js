// 1
// const number = prompt()
// if (number >= 50) {
//     console.log('big')
// }else if (number >= 25) {
//     console.log('medium');
// }else{
//     console.log('small')
// }

// 2

// else if გამოიყენება ისეთ პასუხებზე რომელზეც ვერ მოელოდები ხოლო switch case-ი კი გამოიყენება უკვე წინასწარ ნამეტყველები პასუხით.

// 3

let hasTicket = true;
let isVip = false;

if (hasTicket === true || isVip === true){
    console.log('შესვლა ნებადართულია')
}else{
    console.log('შესვლა აკრძალულია');
}


// 4


let isLoggedIn = true;

isLoggedIn === true? console.log("Welcome Back!") : console.log("Please Log In");

// 5

let role = 'admin'


switch (role) {
    case 'admin':
        console.log("თქვენ გაქვთ სრული წვდომა სისტემაზე");
        break
    case "moderator":
        console.log("თქვენ შეგიძლიათ კონტენტის მართვა");
        break
    case "student":
        console.log("თქვენ შეგიძლიათ მხოლოდ ინფორმაციის წაკითხვა");
        break
    default:
        console.log("უცნობი სტატუსი");
}

