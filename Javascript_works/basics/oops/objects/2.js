car={name:'honda city',manufacture:'honda',price:1300000}

//find name of car
//check manufactrue is present or not
//increment price by 100000
//add property variant manual/automatic
//add colors- white,black,grey

console.log(car);
console.log(car['name']);
console.log('manufacture' in car);
car['price']+=100000
console.log(car);
car['variant']='manual'
car['colors']=['white','black','grey']
console.log(car);