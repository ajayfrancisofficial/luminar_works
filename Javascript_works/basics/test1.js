
// 1.Write a program to find  square values of non prime numbers from range1 to range2?
var range1 = 5
var range2 = 20
for (; range1 <= range2; range1++) {
    for (var i = 2; i < range1; i++) {
        if (range1%i==0){
            console.log(range1**2);
            break
        }

    }




}
//6 8 9 10 12
