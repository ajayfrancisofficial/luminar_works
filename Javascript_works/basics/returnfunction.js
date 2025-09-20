// function add(num1,num2){
//     var sum=num1+num2
//     return sum

// }
// console.log(add(5,6));
// a=add(100,200)
// console.log();


///////////////////////////////////////////////////////


// function display(){
//     for(let i=1;i<=5;i++){
//         return i
//     }
// }
// console.log(display());



/////////////////////////////////////////////////
//greatest among 2 numbers
// function greatest(a, b) {
//     return a>b?`${a} is greater`:b>a?`${b} is greater`:`equal`
// }

// console.log(greatest(6,5));

//////////////////////////////////////////////////////////
//prime check

// function prime(n){
//     for(var i=2;i<n;i++){
//         if(n%i==0){
//             return `${n} is nonprime`
//         }
//     }
//     return `${n} is prime`
// }

// console.log(prime(8));
////////////////////////////////////////////////////////////////////////
// prime nos. btw range
// function rangeprime(r1,r2){
//         for(;r1<=r2;r1++){
//             if(typeof(prime(r1))=='number'){
//                 console.log(r1)
//             }
//         }
// }
// function prime(n){
//     for(var i=2;i<n;i++){
//         if(n%i==0){
//             break
//         }
//     }
//     if(n==i){
//     return n
//     }
    
// }
// rangeprime(5,20)
//////////////////////////////////////////////////////
// prime nos. btw range // another logic
function rangeprime(r1,r2){
        for(;r1<=r2;r1++){
            if(prime(r1)){
                console.log(r1)
            }
        }
}
function prime(n){
    for(var i=2;i<n;i++){
        if(n%i==0){
            return false
        }
    }
    return true
    
}
rangeprime(5,20)