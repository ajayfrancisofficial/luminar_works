//check whether even number is present or not
// a=[9,3,5]
// console.log(a.some(i=>i%2==0));                 //op false

courses=[
    // id,course,fee,seats
    [1,"MEAN",50000,45],
    [2,"MERN",60000,25],
    [3,"Python",40000,60],
    [4,"Data Science",60000,25],
    [5,"Testing",30000,45],
    [6,"ML",50000,15]
]
//can i do any course with 30000
console.log(courses.some(i=>i[2]<=30000));