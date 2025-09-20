s='abcabcde'
// find the repeating elemnts
newobj={}
newstring=[]

s.split('').map(i=>i in newobj?newstring+=i:newobj[i]=1)
console.log(newstring);