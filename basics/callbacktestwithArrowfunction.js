// Step 1--- Use Arrow functions
let sum=(a,b)=>a+b;
let sub=(a,b)=>a-b;
let div=(a,b)=>a/b;
let mul=(a,b)=>a*b;

// Step 2 pass a function as parameter to other function

function calculator(funcName,a,b){
    console.log(`Perform calculations using two numbers:  ${funcName.name}`);
    return funcName(a,b);
}
//if we are returning something then store it in a variable

//Step 3 User is calling : callback function
let res1=calculator(sum,10,20);
console.log(res1);


let res2=calculator(sub,10,20);
console.log(res2);

let res3=calculator(div,10,20);
console.log(res3);

let res4=calculator(mul,10,20);
console.log(res4);





//wait
setTimeout(() => {
    console.log('wait for 5 sec....');
}, 5000);