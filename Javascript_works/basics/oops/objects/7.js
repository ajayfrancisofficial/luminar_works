st1={ college: 'luminar', name: 'Ajay', rollno: 15 }
// print the keys only                         
for(i in st1){
    console.log(i);                                                             //for ( i of st1)   does not work in case of object
} 
//print the values only
for(i in st1){
    console.log(st1[i]);
}


// easiest way is using Object.keys(st1)                    O should be capital 
// this method op is array