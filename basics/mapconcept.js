let numbers=[1,2,3,4,5];
let newNum=numbers.map(ele=>ele+5);
console.log(newNum);
console.log(numbers);
console.log(`Original Array length is ${numbers.length}`);
console.log(`New Array length is ${newNum.length}`);


let numbers1=[1,2,3]
let newNum1=numbers1.map(ele=>ele*ele);
console.log(newNum1);
console.log(numbers1);

let string=['hello','world','javascript ','playwright']
let s1=string.map(ele=>ele.trim().toUpperCase());
console.log(s1);
console.log(string);

let string1=['hello','world','javascript','playwright']
let s2=string1.map(ele=>ele+ '!');
console.log(s2);
console.log(string1);

//prepend
let links=['contact','help','music','prime']
let newLink=links.map(ele=>'amazon'+ele.trim().toUpperCase())
console.log(newLink);
console.log(links);