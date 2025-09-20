s='want new features sooner'
// 1. find longest word in s
console.log(s.split(' ').reduce((a,b)=>a.length>b.length?a:b));