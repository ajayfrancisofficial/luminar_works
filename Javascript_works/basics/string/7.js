// write a fn to find the no. of vowels in a string
countofV=s=>{
    count=0
    for(i of s){
        if(i=='a'||i=='e'||i=='i'||i=='o'||i=='u'){
            count++
        }
    }
    return count
}
console.log(countofV('luminar technolab'));
