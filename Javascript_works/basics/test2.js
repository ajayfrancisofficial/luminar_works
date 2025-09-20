// 2.write a program to find factorials of prime numbers from range1 to range2?
var range1=5
var range2=20
for(;range1<=range2;range1++){
    for(var i=2;i<range1;i++){
        if(range1%i==0){
            break
        }
    }
 
    if(range1==i){
       var fact=1
        for(var j=2;j<=range1;j++){
            fact*=j
        }
        console.log(fact);
    }
    
}
//5 7 11 13 17 19