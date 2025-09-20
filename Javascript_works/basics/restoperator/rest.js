//rest
//...


// function add(a,b){
//     console.log(a+b);
// }
// add(100,20,30,40)           //does not work properly


function add(...n){
    // console.log(n);
    console.log(n.reduce((a,b)=>a+b));
}
add(20,30,40)
add(50,20,400,67)


