employees = [
    [3, 'anu', 'developer', 'kochi', 75000, 2],
    [2, 'amal', 'tester', 'calicut', 45000, 2],
    [5, 'arun', 'developer', 'trissur', 65000, 1],
    [1, 'mega', 'tester', 'kochi', 50000, 3],
    [4, 'alex', 'developer', 'kottayam', 25000, 1]
]
// display the details of mega
// for (i of employees) {
//     if (i[1] == 'mega')
//         console.log(i);


// }

//using filter
// console.log(employees.filter(i=>i[1]=='mega')[0]);

//using find
console.log(employees.find(i=>i[1]=='mega'));