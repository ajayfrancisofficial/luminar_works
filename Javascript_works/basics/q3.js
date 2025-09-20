var n = 5
sum=0
for (let i = 1; i <= n; i++) {
if(n%i==0){
    sum+=i

}
}
console.log("Sum of Factors of",n,"is",sum);