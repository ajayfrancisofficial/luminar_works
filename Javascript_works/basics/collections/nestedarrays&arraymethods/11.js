products=[   
    [1,'hide&seek',60,4],
    [3,'oreo',30,15],                                               //id,name,price,stockvalue
    [2,'parle-g',10,60],
    [4,'momsmagic',20,34],
    [5,'tiger',10,40],
]
//find item name with lowest stock value
// console.log(products.sort((a,b)=>a[3]-b[3])[0][1]);



////////////////////////////////////////////////
console.log(products.reduce((a,b)=>a[3]<b[3]?a:b)[1]);