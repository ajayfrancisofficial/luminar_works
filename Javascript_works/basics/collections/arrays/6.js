//given an array, we need 2 new arays in which one contains only positive and other array contains neg no.s from the given arrays
a=[1,-4,2,6,-7,-6,100,-29]
newarrays(a)
function newarrays(a){
    pos=[]
    neg=[]
    for(i of a){
        i>=0?pos.push(i):neg.push(i)
    }
    console.log(pos);
    console.log(neg);
}