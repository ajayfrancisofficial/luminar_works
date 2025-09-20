s='hi hello luminar hello'
count={}
// need a new object with nonrepeating words as keys.......and their count as values
s.split(' ').map(i=>i in count?count[i]+=1:count[i]=1)
console.log(count);