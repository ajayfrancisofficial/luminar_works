function newArray(a){
    b=[]
    for(i of a){
        i>5?b.push(i+1):i<5?b.push(i-1):b.push(i)
    }
    return b
}
console.log(newArray([2,9,6,3,1]));