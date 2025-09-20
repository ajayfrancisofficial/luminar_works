// *
// * *
// *   *
// *     *
// *   *
// * * 
// *



for (r = 1; r <= 4; r++) {
    s = ''
    for (c = 1; c <= r; c++) {
        r==c||c==1?s+='* ':s+='  '
    }
    console.log(s);
}
for (r = 3; r >= 1; r--) {
    s = ''
    for (c = 1; c <= r; c++) {
        r==c||c==1?s+='* ':s+='  '
    }
    console.log(s);
}
//to measure the performance of the code.. 
// use count++ in every loop..and at last print the value of count to see the no. of iterations
