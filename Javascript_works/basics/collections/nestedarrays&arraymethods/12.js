products=[   
    [1,'hide&seek',60,4],
    [3,'oreo',30,15],                                               //id,name,price,stockvalue
    [2,'parle-g',10,60],
    [4,'momsmagic',20,34],
    [5,'tiger',10,40],
]
//find stockvalue of product with highest price
// console.log(products.sort((a,b)=>b[2]-a[2])[0][3]);


///////////////////////////////////////////
console.log(products.reduce((a,b)=>a[2]>b[2]?a:b)[3]);