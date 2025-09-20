// write a fn to remove vowels from a string
removeV=s=>{
    newstring=''
    for(i of s){
        if(i=='a'||i=='e'||i=='i'||i=='o'||i=='u'){
            continue
        }
        newstring+=i
    }
    return newstring
}
console.log(removeV('luminar technolab'));