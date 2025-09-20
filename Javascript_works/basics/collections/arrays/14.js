// find the longest word in s
s='built with compatibility in mind'
function longestword(s){
    words=s.split(' ')
    longest=words[0]
    for(i of words){
        longest.length<i.length?longest=i:''
    
    }
    return longest
}
console.log(longestword(s));