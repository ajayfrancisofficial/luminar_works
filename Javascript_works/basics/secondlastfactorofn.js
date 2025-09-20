//pgm to find second last factor of n
var n = 8
for (let i = n-1; i > 0; i--) {
    if (n % i == 0) {
        console.log(i)
        break

    }
    

}