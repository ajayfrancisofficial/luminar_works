a=[6,4,2,3,1,5]
sum=9
count=0
// print the pairs of elemnts that add up 9
for(i of a){
    count++
    for(j of a){
        count++
        if(i+j==sum){
            console.log(i,j);
        }
    }
}
console.log(count);                        //count 42 (iterations)