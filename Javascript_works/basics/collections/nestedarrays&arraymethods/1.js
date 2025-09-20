a=[[34,56],[12,87,5],[9,0,3,2,67]]
console.log(a);

// print number >10
for(i of a){
    for( j of i){
        if(j>10){
            console.log(j);
        }
    }
}