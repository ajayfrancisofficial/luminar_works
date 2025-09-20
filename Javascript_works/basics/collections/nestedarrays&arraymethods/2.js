employees=[
        [3,'anu','developer','kochi',75000,2],
        [2,'amal','tester','calicut',45000,2],
        [5,'arun','developer','trissur',65000,1],
        [1,'mega','tester','kochi',50000,3],
        [4,'alex','developer','kottayam',25000,1]
]
//display all emp names

// for(i of employees){
//     console.log(i[1]);
// }

//using arraymethod
// console.log(employees.map(i=>i[1]));



///////////////////////////////////////
//find the names of testers
// for(i of employees){
//     if(i[2]=='tester'){
//         console.log(i[1]);
//     }
// }
//using arraymethod
console.log(employees.filter(i=>i[2]=='tester').map(i=>i[1]));