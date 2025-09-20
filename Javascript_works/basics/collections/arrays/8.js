a=[2,5,8,9,34,56,11]
// op = prime aray and nonprime array
function primenonprime(a){
    p=[]
    n=[]
    for(i of a){
        for(j=2;j<i;j++){
            if(i%j==0){
                break
            }

        }
        j==i?p.push(i):n.push(i)
    }
    console.log('prime array is',p );
    console.log('nonprime array is',n);
}
primenonprime(a)