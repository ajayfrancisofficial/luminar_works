// a=[1,2,3,4]
// console.log(a.forEach(i=>i**3));            //   forEach doesnt have return inbuilt in it
// a.forEach(i=>console.log(i**3))             // this works


courses=[
    // id,course,fee,seats
    [1,"MEAN",50000,45],
    [2,"MERN",60000,25],
    [3,"Python",40000,60],
    [4,"Data Science",60000,25],
    [5,"Testing",30000,45],
    [6,"ML",50000,15]
]
// find the fees of each course
courses.forEach(i=>console.log(i[2]));
console.log(courses.map(i=>i[2]));