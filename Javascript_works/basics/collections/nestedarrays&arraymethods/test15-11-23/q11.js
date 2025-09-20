courses=[
    // id,course,fee,seats
    [1,"MEAN",50000,45],
    [2,"MERN",60000,25],
    [3,"Python",40000,60],
    [4,"Data Science",60000,25],
    [5,"Testing",30000,45],
    [6,"ML",50000,15]
]
// 11.Find total fee of both MEAN and MERN?
console.log(courses.filter(i=>i[1]=='MEAN'||i[1]=='MERN').map(i=>i[2]).reduce((a,b)=>a+b));