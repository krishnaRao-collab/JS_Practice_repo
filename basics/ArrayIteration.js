let product=['Macbook','Windows','Keyboard','sim','iphone'];

// product.forEach(ele =>{

//     console.log(ele);
//     if(ele==='sim')
//         console.log('iam an airtel sim');
//         return false;
// });


let flag=product.some(ele =>{

    console.log(ele);
    if(ele==='sim'){
        console.log('iam an airtel simmmmmmmmmmmmmmmmmmmm');
        return true;
    }
    return false;
});
console.log(flag);

let numbers=[10,20,30,40];
let result=numbers.some((element,index,array)=>{

    console.log('Element',element);
    console.log('Index',index);
    console.log('Array',array);
    return element>25 //condition
});
console.log(result);