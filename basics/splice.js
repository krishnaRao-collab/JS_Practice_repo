//remove single element
let fruits=['apple','banana','kiwi','grape','guava']
let removed=fruits.splice(2,1)
console.log(fruits);
console.log(removed);

//remove multiple elements
let fruits1=['apple','banana','kiwi','grape','guava']
let removed1=fruits1.splice(2,3);
console.log(fruits1);
console.log(removed1);

//remove from negative index
let fruits2=['apple','banana','kiwi','grape','guava']
let removed2=fruits2.splice(-1);
console.log(fruits2);
console.log(removed2);

//Adding single element
let fruits3=['apple','banana','kiwi','grape','guava']
fruits3.splice(1,0,'mango');
console.log(fruits3);

//Adding multiple elements
let numbers=[4,5,6]
numbers.splice(0,0,1,2,3);
console.log(numbers);

//add to end
let numbers1=[4,5,6]
numbers1.splice(4,0,7,8,9);
console.log(numbers1);

//Replace single element
let fruits4=['apple','banana','kiwi','grape','guava']
fruits4.splice(1,1,'mango');
console.log(fruits4);

//Replace multiple elements

let fruits5=['apple','banana','kiwi','grape','guava']
fruits5.splice(1,3,'mango','litchi');
console.log(fruits5);
