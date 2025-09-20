products=[   
    [1,'hide&seek',60,4],
    [3,'oreo',30,15],                                               //id,name,price,stockvalue
    [2,'parle-g',10,60],
    [4,'momsmagic',20,34],
    [5,'tiger',10,40],
]
// find price of oreo
// console.log(products.filter(i=>i[1]=='oreo')[0][3]);


console.log(products.find(i=>i[1]=='oreo')[2]);
