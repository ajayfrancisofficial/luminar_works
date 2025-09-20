// 4.Find course having lowest fee?
courses=[
    // id,course,fee,seats
    [1,"MEAN",50000,45],
    [2,"MERN",60000,25],
    [3,"Python",40000,60],
    [4,"Data Science",60000,25],
    [5,"Testing",30000,45],
    [6,"ML",50000,15]
]
console.log(courses.reduce((a,b)=>a[2]<b[2]?a:b)[1]);