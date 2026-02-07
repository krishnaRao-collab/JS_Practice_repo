let numbers=[1,2,3,4,5,6,7,8,9,10]
let even=numbers.filter(ele=>ele%2===0)
console.log(even);

let numbers1=[1,2,3,4,5,6,7,8,9,10]
let greater=numbers1.filter(ele=>ele>5)
console.log(greater);

let numbers2=[1,2,3,4,5,6,7,8,9,10]
let newNum=numbers2.filter(ele=>ele>3 && ele<8)
console.log(newNum);

let string=['hello','java','playwright','javascript']
let s1=string.filter(ele=>ele.length>4)
console.log(s1);

let footerlinks=['CONTACT', 'HELP', 'amazonMUSIC', 'amazonPRIME' ]
let amazonstring=footerlinks.filter(ele=>ele.startsWith('amazon'));
console.log(amazonstring);

//Advance Filtering ---Chaining Filter

let num=[-85,0,-89,92,-67,78,-95,43,88];
let n1=num.filter(ele=>ele>0).filter(ele=>ele>70)
console.log(n1);

//Complex chaining
let header=['amazonCONTACT','amazonHELP','amazonMUSIC','amazonPRIME']
let newHeader=header.filter(ele=>ele.startsWith('amazon')).filter(ele=>ele.toLowerCase().includes('prime'))
console.log(newHeader);