//find sum of even nos. from num1 to num2
var num1=7
var num2=15
var sum=0
for(;num1<=num2;num1++){
    if(num1%2==0){
        sum+=num1
    }
}
console.log(sum);