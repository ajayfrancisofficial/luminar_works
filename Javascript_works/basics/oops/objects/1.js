st1={ college: 'luminar', name: 'Ajay', rollno: 15 }
console.log(st1);
//key value pair
//heterogenoeus
//data access
console.log(st1['college']);           //best way to acces
//or
console.log(st1.name);                  // may give error sometimes


//add new data
st1['place']='kochi'            //best way
console.log(st1);               
//or
st1.age=23
console.log(st1);      

//update
st1['name']='anu'
console.log(st1);  



//check whether a key is present or not in object-----true or false
console.log('nam' in st1);