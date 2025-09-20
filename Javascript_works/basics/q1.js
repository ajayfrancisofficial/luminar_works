// write a program to find the factorial of even numbers from range1 to range2?
var range1 = 1
var range2 = 10
for (; range1 <= range2; range1++) {
    
    if (range1 % 2 == 0) {
        fact = 1
        for (let i=range1; i > 1; i--) {
            fact *= i
        }
        console.log(fact);
    }
}