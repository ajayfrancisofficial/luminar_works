//array of objects
var mobiles=[
    {name:'nokia',price:30000,display:'lcd',nw:'4g'},
    {name:'apple',price:100000,display:'led',nw:'5g'},
    {name:'samsung',price:80000,display:'led',nw:'5g'},
    {name:'oppo',price:15000,display:'lcd',nw:'4g'},
    {name:'mi',price:25000,display:'lcd',nw:'4g'}
]
// console.log(mobiles);

//find total no. of mobiles
// console.log(mobiles.length);

//display all mobile names
// console.log(mobiles.map(i=>i['name']));

//find mobiles with 4g network
// console.log(mobiles.filter(i=>i['nw']=='4g').map(i=>i['name']));

//display of samsung
// console.log(mobiles.find(i=>i['name']=='samsung')['display']);

//find mobile with highest price
// console.log(mobiles.reduce((a,b)=>a['price']>b['price']?a:b)['name']);

//total price
console.log(mobiles.map(i=>i['price']).reduce((a,b)=>a+b));