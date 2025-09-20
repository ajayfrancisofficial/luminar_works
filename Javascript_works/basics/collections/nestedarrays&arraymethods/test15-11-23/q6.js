courses=[
    // id,course,fee,seats
    [1,"MEAN",50000,45],
    [2,"MERN",60000,25],
    [3,"Python",40000,60],
    [4,"Data Science",60000,25],
    [5,"Testing",30000,45],
    [6,"ML",50000,15]
]
// 6.find list of courses with fee 20000 to 40000 range?
console.log(courses.filter(i=>i[2]>=20000&&i[2]<=40000).map(i=>i[1]));