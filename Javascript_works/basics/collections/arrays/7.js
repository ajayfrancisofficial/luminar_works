expenses=[20000,6000,15000,130000,50000,13000]
// find the max expense and min expense and total expense
function maxexpense(a){
    max=a[0]
    for(i of a){
        i>max?max=i:""
    }
    return max
}
console.log(maxexpense(expenses));


function minexpense(a){
    min=a[0]
    for(i of a){
        i<min?min=i:""
    }
    return min
}
console.log(minexpense(expenses));


function totalexpense(a){
    total=0
    for(i of a){
        total+=i
    }
    return total
}
console.log(totalexpense(expenses));