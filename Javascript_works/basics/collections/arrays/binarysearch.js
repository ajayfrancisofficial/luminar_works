function binarysearch(a,e){
     var flag=0
     var lower=0
     var upper=a.length-1
     //sort
     a.sort((a,b)=>a-b)

     while(lower<=upper){
        mid=Math.floor((lower+upper)/2)
        if(a[mid]==e){
            flag=1
            break
        }
        else if(e>a[mid]){
            lower=mid+1
        }
        else if(e>a[mid]){
            upper=mid-1
        }
        
     }
     return flag==1?'present':'not present'
}
console.log(binarysearch([1,2,55,77,45,64,366,56],3));
