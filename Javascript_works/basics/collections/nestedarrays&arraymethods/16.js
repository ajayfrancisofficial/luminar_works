products=[   
    [1,'hide&seek',60,4],
    [3,'oreo',30,15],                                               //id,name,price,stockvalue
    [2,'parle-g',10,60],
    [4,'momsmagic',20,34],
    [5,'tiger',10,40],
]
// find the total price
console.log(products.map(i=>i[2]).reduce((a,b)=>a+b));                   // use map to make it a array with only numbers
                                                                         // because arithmetic operations wont work in reducemethod if the input array is not numbers