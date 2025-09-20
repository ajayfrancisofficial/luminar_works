var a=[2,5,7,9,3,9]
// new array should contain the squares if this array elemnts

function squarearray(a){
b=[]
for(i of a){
    b.push(i**2)
}
return b
}
console.log(squarearray(a));