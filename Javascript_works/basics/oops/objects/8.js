s='luminar Technolablalal'
recursiveelements(s)
//write a fn to find first and last recursive elemnts in s
//repiting elemnts are n l a
// op should be n a                                               // repeated elemnts should be stored in a object because it does have only unique key values..whereas if string is used if repeated elemnst occur more than 2 times,,it would be an issue
function recursiveelements(s){
obj={}
repeat={}
s.toLowerCase().split(' ').join('').split('').map(i=>i in obj?repeat[i]=1:obj[i]=1)                     //remove the spaces 
// console.log(obj);
console.log(repeat);
r=Object.keys(repeat)
console.log(r);
console.log(r[0],r[r.length-1]);

}