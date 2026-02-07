let user ={
    name:'tom',
    age:60,
    isActive:true
};

console.log(user);
//console.log(user.age);
//console.log(user['age']);

user.age=30;
//console.log(user.age);
delete user.age

// Object iteration
console.log('-------------------------');

let emp={
    eid:1001,
    ename:'Ram',
    esal:50000,
    edesig:'Senior QA'
};

for(let temp in emp){

    console.log(temp+":"+emp[temp]);
}

