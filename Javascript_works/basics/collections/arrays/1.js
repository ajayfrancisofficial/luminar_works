var numbers=[1,2,3,500,80,8900,7,6,999,'hello',7.78,false]
console.log(numbers);
console.log( numbers.length);
console.log(numbers[0]);
console.log(numbers[numbers.length-1]);
//adding elemnts
numbers.push(5,8,7)
console.log(numbers);
numbers.push('hi',3)

console.log(numbers);

//popping elemnts
numbers.pop()
console.log(numbers);
//updating
numbers[0]=100
console.log(numbers);