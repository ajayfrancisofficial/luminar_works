//remove the given char from the string
function rmelmnts(s,e){  
    newstring=''
    for(i of s){
        if(i!=e){
            newstring+=i
            
        }
    }
    return newstring
}
console.log(rmelmnts('luminar Technolab','a')); 