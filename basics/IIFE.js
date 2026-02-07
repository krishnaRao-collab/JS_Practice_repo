(function(){
    console.log('hello playwright.....');
})();

console.log('-------------------------------');

let v1=(function(name){

    console.log('name is:' +name);
})('krishna');

console.log('-------------------------------');

let v2=(function(empName){
    console.log('empname:' +empName);
    return empName.toUpperCase();
    
})('rama')
console.log(v2);