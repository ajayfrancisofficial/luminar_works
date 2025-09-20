employees=[
    [3,'anu','developer','kochi',75000,2],
    [2,'amal','tester','calicut',45000,2],
    [5,'arun','developer','trissur',65000,1],
    [1,'mega','tester','kochi',50000,3],
    [4,'alex','developer','kottayam',25000,1]
]
// find the employee name with lowest salary
// console.log(employees.sort(((a,b)=>a[4]-b[4]))[0][1]);






////using reduce
console.log(employees.reduce((a,b)=>a[4]<b[4]?a:b)[1]);
