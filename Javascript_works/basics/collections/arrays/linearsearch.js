// check whether the given elemnt is present or not                       //linear search
console.log(checkelement([1,2,55,77,45,64,366,56],3));
function checkelement(a,b){
    count=0
    for(i of a){                                                    // count is used to measure the time complexity
        count++
        if(i==b){
            return 'present'+count
        }
    }
    return 'not present'+count
}

