//recursive fn:-  a fn calling itself

// function hello(){
// console.log("hello");
// hello()

// }
// hello()
///////////////////////////////////////////////////////////////////
// sum of first n terms
// function sum(n){
//     if(n==0){//stopping condition
//         return n
//     }
//     else{
//         return n+sum(n-1)// 5+sum(4)=15
//                             //4 +sum(3)=10
//                                 //3+sum(2)=6
//                                     //2+sum(1)=3
//                                         //1+sum(0)=1
//     }
// }
// console.log(sum(5));
////////////////////////////////////////////////////////////////////////
//factorial using recursive fn
// function fact(n){
//     return n==1?n:n*fact(n-1)

// }
// console.log(fact(5));


/////////////////////////////////////////////////////////////////////////////
//fibonacci using recursive fn

function fibonacci(n){
    if(n<=1){
        return n
    }
    else{
        return fibonacci(n-1)+fibonacci(n-2)
        // fib(2)+fib(1)=1+1=2
    }
}
for(i=0;i<10;i++){
    console.log(fibonacci(i));
}
//fibonacci(0)=0
//fibonacci(1)=1
//fibonacci(2)=1
//fibonacci(3)=2
