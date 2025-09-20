// count the no. of char b in string a


function cntelmnts(a,b){  
    count=0
    for(i of a){
        if(i==b){
            count+=1
        }
    }
    return count
}
console.log(cntelmnts('luminar Technolab','f'));     // case sensitive
