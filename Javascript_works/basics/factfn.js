function factorial(n){
    fact=1
for(;n>1;n--){
fact*=n
}
return fact
}
// console.log(factorial(5));

//pgm to find fact between range
function rangefactorial(r1,r2){      //callback fns
for(;r1<=r2;r1++){
    console.log(factorial(r1));
}

}
rangefactorial(1,5)