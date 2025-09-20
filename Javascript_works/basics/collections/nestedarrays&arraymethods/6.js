employees = [
    [3, 'anu', 'developer', 'kochi', 75000, 2],
    [2, 'amal', 'tester', 'calicut', 45000, 2],
    [5, 'arun', 'developer', 'trissur', 65000, 1],
    [1, 'mega', 'tester', 'kochi', 50000, 3],
    [4, 'alex', 'developer', 'kochi', 25000, 1]
    
]
// find names of developers from kochi
// for(i of employees){
//     if(i[2]=='developer'&&i[3]=='kochi'){
//         console.log(i[1]);
//     }
// }

//using filter                                         //important
console.log(employees.filter(i=>i[2]=='developer'&&i[3]=='kochi').map(i=>i[1]));                 //works in the order of left to right
