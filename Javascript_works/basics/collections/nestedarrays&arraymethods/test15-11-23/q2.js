// 2. find sum of even numbers in a
a=[9,8,7,6,5,4,3,2,1]
console.log(a.filter(i=>i%2==0).reduce((a,b)=>a+b));