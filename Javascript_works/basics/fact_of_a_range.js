var r1 = 1
var r2 = 5
//op should be 1 2 6 24 120

for (; r1 <= r2; r1++) {
    fact = 1
    
    for (let i = r1; i > 1; i--) {
        fact *= i
    }
    console.log(fact);




}