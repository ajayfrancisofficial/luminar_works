// 1.Write a functions to count the number of 0 in given number?
// eg: countOfZero(10010)  
// out: count of zero is 3

function countofzero(n){
    var s=String(n)
    count=0
    for(i of s){
        if(i=='0'){
            count+=1
        }
    }
    return count
}
console.log(`Count of zero is ${countofzero(10010)}`);