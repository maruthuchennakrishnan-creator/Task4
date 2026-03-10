console.log("Function - 1");


function greetUser(name){
    console.log("Welcome to Stackly - " + name);
    

}
greetUser("Maruthu")

//2
function calculateSalary(basic , bonus){
    return basic + bonus ;

}
console.log(calculateSalary(25000 , 10000));

//3

function checkEvenOdd(num){
    return num % 2 === 0 ? "Even" : "Odd"
}
console.log(checkEvenOdd(7));

//4

function findMax(a,b,c){
    return Math.max(a,b.c);

}
console.log(findMax(10,25,15));

//5

function calculateGst(price){
    return price + (price * 0.18);
}
console.log(calculateGst(100));

//6

function login(username,password){
    if(username === "Maruthu" && password === "9677"){
        console.log("Login Successful");
        
    }
}
login("Maruthu" , "9677")

console.log("Default Parameters" , "(7-8)");

//7

function createEmployee(name , role = "Trainee"){
    console.log("Name:", name , "role :", role);
    
}
createEmployee("Suresh");

//8

function calculateDiscount(price , discount = 10){
    let finalPrice = price - (price * discount /100);
    console.log(finalPrice);
    
}
calculateDiscount(1000);

//9

function orderFood(item,quantity = 1){
    console.log("item :",item,"Quantity:",quantity);
    
}
orderFood("Biriyani")

console.log("Scope -(10 -12 )");

//10

let company = "TheStackly" ;

function showCompany(){
    console.log(company);
    
}
showCompany();

//11 
if(true){
    var a = 10;
    let b = 20;
    const c = 30;
}
console.log(a);
//12

function testScope(){
    let x = 1000
    console.log(x);
    
}
testScope();

console.log("Hoisting - (13 - 15)");

//13

console.log(x);
var x = 10;

//14


let y = 20;

//15

hello();

function hello(){
    console.log("Function Hoisting");
    
}

console.log("Functio Type (16 - 18)");

//16

function namedFunction(){
    console.log("Named Function Example");
    
}

namedFunction();

//17

let multiply = function(a,b){
    return a * b ;

}
console.log(multiply(4,5));

//18

let square = (num) => num * num;
console.log(square(6));

console.log("Callback & Higher Order (19 - 22)");

//19

function processData(callback){
    console.log("Processing...");
    callback();
    
}

processData(function(){
    console.log("callback executed");
    
});

//20

function add(a,b){
    return a+b;

}
function sub(a,b){
    return a-b;
}
function calculate(a,b,operation){
    return operation(a,b);
}

console.log(calculate(10,15,add));
console.log(calculate(10,15,sub));

//21

function task(callback){
    console.log("calculation done");
    callback();
    
}
task(function(){
    console.log("Task Completed");
    

});

//22

function getUser(callback){
    let user = {name : "Maruthu", age : 27};
    callback(user);
}
getUser(function(data){
    console.log(data);
    
});

console.log("Currying (23 - 24)");

//23

function add(a){
    return function(b){
        return function(c){
            return a+b+c;
        }
    }
}
console.log(add(2)(3)(4));

//24

function multiply1(a){
    return function(b){
        return function(c){
            return a*b*c;
        }
    }
}

console.log(multiply1(2)(3)(4));

console.log("IIFE(25 - 26)");

//25
(function(){
    console.log("Website Loaded");
    
})();

//26
(function(){
    let price = 1000;
    let discount = 10;
    let finalPrice = price - (price * discount/100);
    console.log(finalPrice);
    
}) ();

console.log("9.Generator Function (27 - 28)");

//27

function* couponGenerator(){
   
     yield "DISC10";
      yield "DISC20";
       yield "DISC30";
}

let gen = couponGenerator();
console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next().value);

//28

function*  motivation(){

    yield "Keep Coding";
    yield "Never Give Uop";
    yield "Practice Daily";

}

let msg = motivation();
console.log(msg.next().value);
console.log(msg.next().value);
console.log(msg.next().value);

console.log("10.Spread Operator (29 - 31)");

//29 

let arr1 = [1,2,3];
let arr2 = [4,5,6];
let total = [...arr1,...arr2];
console.log(total);

//30

let arr = [10,20,30];
let val = [...arr];
console.log(val);

//31

let obj = {name : "Maruthu"};
let obj1 = {role : "Developer"};

let total1 = {...obj,...obj1};
console.log(total1);

console.log("11.Rest Operator (32-34)");

//32

function showFull(...numbers){
    return numbers.reduce((a,b)=>a+b,0);
}
console.log(showFull(1,2,3,4,5));

//33

function showFulls(first,...rest) {
    console.log("First:",first);
    console.log("Rest:",rest);
} 
showFulls(1,2,3,4,5,6)

//34

function hotelBill(...price){
    let totals = price.reduce((a,b)=>a+b,0);
    console.log(totals);
    

}
hotelBill(100,200,300);

console.log("12.Destructuring (35 - 38)");

//35

let num = [10,20,30,40];
let [e,b,c,d] = num;
console.log(e,b,c,d);

//36

let person = {name : "Maruthu",role: "Developer",salary:40000};
let {name,role,salary} = person;
console.log(name,role,salary);

//37

let arrr = [5,10,15,20];
let [first,,,last]= arrr;
console.log(first,last);

//38

let = values = [1,[2,3],4];
let [r,[o,z],w] = values;
console.log(r,o,z,w);

console.log("13.ArrybManipulation (39 - 40)");

let arrs = [1,2,3,4,5];

arrs.push(6)
console.log(arrs);

arrs.pop()
console.log(arrs);

arrs.shift();
console.log(arrs);

arrs.unshift(0)
console.log(arrs);

//40

let item = [1,2,3,40,50,6];
item.splice(3,2,4,5)
console.log(item);
















































