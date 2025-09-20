employees=[
    [3,'anu','developer','kochi',75000,2],
    [2,'amal','tester','calicut',45000,2],
    [5,'arun','developer','trissur',65000,1],
    [1,'mega','tester','kochi',50000,3],
    [4,'alex','developer','kottayam',25000,1]
]
// find the salary of employee with highest experience

// console.log(employees.sort((a,b)=>b[5]-a[5])[0][4]);


//using reduce
console.log(employees.reduce((a,b)=>a[5]>b[5]?a:b)[4]);