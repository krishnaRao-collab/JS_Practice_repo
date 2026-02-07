//Step 1

let addition=function(a,b){
    return a+b;
}

let subtraction=function(a,b){
    return a-b;
}

let division=function(a,b){
    return a/b;
}

let multiplication=function(a,b){
    return a*b;
}

//Step 2 --Pass function name to other function as parameter

function PerformCalculator(funcName1,funcName2,funcName3,funcName4,a,b){
    //console.log('Using two numbers......');
    console.log(`Using two numbers ${funcName1.name,funcName2.name,funcName3.name,funcName4.name}`);
    let r1= funcName1(a,b);
    let r2= funcName2(a,b);
    let r3= funcName3(a,b);
    let r4= funcName4(a,b);
//return{r1,r2,r3,r4};
    
    return {
        addition:r1,
        subtraction:r2,
        division:r3,
        multiplication:r4
    };
    
}
//Step 3 User is calling the callback function
let res1=PerformCalculator(addition,subtraction,division,multiplication,10,20)
console.log(res1);