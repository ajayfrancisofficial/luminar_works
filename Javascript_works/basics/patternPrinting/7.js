// * * * * *
//  * * * * *
//   * * * * *
//    * * * * *
//     * * * * *
//parallelogram
for (r = 1; r <= 5; r++) {
    s = ''
        for (sp = 1; sp <= r - 1; sp++) {
            s += ' '
        }
    
    for (st = 1; st <= 5; st++) {
        s += '* '
    }
    console.log(s);
}