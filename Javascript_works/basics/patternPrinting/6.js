//    *
//   * *
//  * * *
// * * * *
// pyramid

for(r=1;r<=4;r++){
    s=''
    for(sp=4-r;sp>=1;sp--){                                                    //st for star and sp for space
        s+=' '
    }
    for(st=1;st<=r;st++){
        s+='* '
    }
    console.log(s);
}
