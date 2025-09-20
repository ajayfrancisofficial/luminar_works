a=[6,4,2,3,1,5]
a.sort((a,b)=>a-b)
// print the pairs of elemnts that add up 9
sum=9
count=0
lower=0
upper=a.length-1
while(lower<upper){
    count++
    s=a[lower]+a[upper]
    if(sum==s){
        console.log(a[lower],a[upper]);
        lower++
        upper--
    }
    else if(s<sum){
        lower++
    }
    else{
        upper--
    }
}
console.log(count);                      // count 4 (iterations)