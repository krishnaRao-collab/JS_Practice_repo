let person={
    name:'Rama',
    gender:'male',
    MartialStatus:'Single'
};

 let keys=Object.keys(person);
 console.log(keys);
 console.log(keys.length);

console.log('===================================');

let val=Object.values(person);
console.log(val);
console.log(val.length);

console.log('===================================');

let pairs=Object.entries(person); //print as a pairs
console.log(pairs);
console.log(pairs.length);

console.log('*****************************************');
//find key by value
for (let key in person) {
   
    if(person[key]==='Rama'){
        console.log(key);
    }
}
console.log('##############################################')
