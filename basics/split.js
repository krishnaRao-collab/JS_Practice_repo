
//split by underscore

let m1='java_javascript_python_cobol';
let m2=m1.split('_');
console.log(m2);
console.log(m2[2]);

//split by semicolon

let m3='bob;123;true;varanasi'
let m4=m3.split(';');
console.log(m4);

//split by space

let m5='playwright use with typescript'
let m6=m5.split(' ');
console.log(m6);

//split by word

let m7='javascript is a wiered language'
let m8=m7.split('wiered');
console.log(m8[0]);
console.log(m8[1]);
console.log(m8[-1]);