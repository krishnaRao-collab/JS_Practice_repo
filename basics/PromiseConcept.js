let myPromise=new Promise((resolve,reject)=>{
    console.log('Start Promise...');

    let success=false;
    if(success){
        resolve('Training started...')
    }
    else{
        reject('failed !...')
    }
})

myPromise.then(result=>{
    console.log(result);
}).catch(error=>{
    console.log(error);
}).finally(()=>{
    console.log('done !!!');
})

let myCake=new Promise((resolve,reject)=>{
    console.log('Start Cake..');

    let success=false;
    if(success){
        resolve('Cake is Prepared !!...')
    }
    else{
        reject('Cake is not prepared')
    }
})
myCake.then((result=>{
    console.log(result);
})).catch(error=>{
    console.log(error);
}).finally(()=>{
    console.log('done...');
})

//Promise.all() ---wait for all promises to resolve/reject --if see any reject --STOP

let Promise1=new Promise((resolve,reject)=>{
    resolve('Promise 1 resolved...')
})

let Promise2=new Promise((resolve,reject)=>{
    reject('Promise 2 rejected...')
})

let Promise3=new Promise((resolve,reject)=>{
    reject('Promise 3 rejected...')
})

Promise.all([Promise1,Promise2,Promise3])
    .then(result=>{
        console.log(result);
    })
    .catch(error=>{
        console.log(error);
    })
   .finally(()=>{
    console.log('done...');
})

// Promise.race() ---- why setTimeout()--because, picks the promise that settles first

let Promise11=new Promise((resolve,reject)=>{
    setTimeout(() => {
        resolve('p11 is done..')
    }, 4000);
})

let Promise22=new Promise((resolve,reject)=>{
    setTimeout(() => {
      resolve('p22 is done..')  
    }, 3000);
})

let Promise33=new Promise((resolve,reject)=>{
    setTimeout(() => {
        resolve('p33 is done..')
    }, 5000);
})

Promise.race([Promise11,Promise22,Promise33])
.then(result=>{
console.log(result);
})
.catch(error=>{
    console.log(error);
})
.finally(()=>{
    console.log('Task Completed !!');
})

// Promise.allSettled() --- picks all promises irrespective of resolve/reject

let Promise44=new Promise((resolve,reject)=>{
        resolve('p44 is done..')
})

let Promise55=new Promise((resolve,reject)=>{
      reject('p55 is done..')  
})

let Promise66=new Promise((resolve,reject)=>{
    
        resolve('p66 is done..')
})

Promise.allSettled([Promise44,Promise55,Promise66])
.then(result=>{
console.log(result);
})
.catch(error=>{
    console.log(error);
})
.finally(()=>{
    console.log('Task Completed !!');
})