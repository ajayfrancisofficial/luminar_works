//create a new array with common elements
function commonarray(a,b){
    common=[]
    for(i of a){
        for(j of b){
            if(i==j){
                common.push(i)
            }
        }
    }
    return common
}
console.log(commonarray([1,2,3,4,5],[3,4,5,6,7,8]));