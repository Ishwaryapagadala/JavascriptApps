//multi line string
//Backtick
let info = `Welcome to it
Welcome to  vignan
welcome to mern stack`;
console.log(info);
//string intrerpolation
let firstname="ishwarya";
let lastname="pagadala";
console.log(`${firstname} ${lastname}`);
//array destructing
let pname=["Realme","lg","vivo"];
let  [brand1,brand2,brand3]=pname;
console.log(brand1);
console.log(brand2);
console.log(brand3);
//object destructing
const movieinfo={moviename:"Bahubali",
    heroname:"Prabhas",
    director:"Rajamouli"};
let{moviename,heroname,director}=movieinfo;
console.log(heroname);
console.log(moviename);
console.log(director);