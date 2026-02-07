let numbers=[1,2,3,4,5]; //total=0 total=total+num= 0+1=1 and so on.. 
let sum=numbers.reduce((total,num)=>total+num,0);
console.log(sum);

let numbers1=[1,2,3,4,5]; //total=0 total=total+num= 0+1=1 and so on.. 
let mult=numbers.reduce((total,num)=>total*num,1);
console.log(mult);

let dict=['hello','playwright','world']
let newDict=dict.reduce((result,ele)=>result+' '+ele, '')
console.log(newDict);


let dict1=['hello','playwright','world']
 let newDict1=dict1.reduce((result,ele)=>result+','+ele)
console.log(newDict1);