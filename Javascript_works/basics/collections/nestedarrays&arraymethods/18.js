products=[   
    [1,'hide&seek',60,4],
    [3,'oreo',30,15],                                               //id,name,price,stockvalue
    [2,'parle-g',10,60],
    [4,'momsmagic',20,34],
    [5,'tiger',10,40],
]
//find product name with lowest price                        // actually there is 2 products with lowest price
console.log(products.reduce((a,b)=>a[2]<b[2]?a:b)[1]);       //gives the last elemnt tht satisfies the condition
console.log(products.reduceRight((a,b)=>a[2]<b[2]?a:b)[1]);  //gives the first elemnt tht satisfies the condition
