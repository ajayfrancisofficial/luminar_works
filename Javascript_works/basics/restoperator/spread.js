// in case of String
s='hello'
console.log([...s]);


//in case of array
a=[1,2,3,4]
b=[5,6,7,8]
console.log([...a,...b]);

//in case of object
obj={1:10,2:20}
console.log({...obj,3:30});         //used to add an elemnt
console.log({...obj,1:100});        // used to update a value