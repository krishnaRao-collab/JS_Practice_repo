let user={

    uname:'rama',
    password:'rk@gmail.com',
    isActive:true
};

Object.freeze(user) //freeze current user object property but cannot add/delete
user.uname='kris';
user.age=40;

delete user.isActive;
console.log(user);

console.log('-------------------');

let emp={

    eid:2001,
    ename:'John',
};

Object.seal(emp); // Allows modification but cannot add/delete
emp.ename='Mark';
emp.age=45;
console.log(emp);
