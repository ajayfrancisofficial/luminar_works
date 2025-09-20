employees = [
    [3, 'anu', 'developer', 'kochi', 75000, 2],
    [2, 'amal', 'tester', 'calicut', 45000, 2],
    [5, 'arun', 'developer', 'trissur', 65000, 1],
    [1, 'mega', 'tester', 'kochi', 50000, 3],
    [4, 'alex', 'developer', 'kottayam', 25000, 1]
]
// find total salary
console.log(employees.map(i=>i[4]).reduce((a,b)=>a+b));