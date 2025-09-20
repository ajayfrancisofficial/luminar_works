a=[10,20,20,10,10,30]
// need a new object with nonrepeating elemnts as keys.......and their count as values
count={}
a.map(i=>i in count?count[i]+=1:count[i]=1)
console.log(count);