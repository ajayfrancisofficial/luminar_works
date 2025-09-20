// 1                                       // multiples of 1
// 2 4                                      // multiples of 2
// 3 6 9                                      // multiples of 3
// 4 8 12 16                                      // multiples of 4


for(r=1;r<=4;r++){
    s=''
    for(c=1;c<=r;c++){
        s=s+r*c+' '
    }
    console.log(s);
}