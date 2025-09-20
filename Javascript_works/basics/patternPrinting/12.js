// 0 0 0 0
//  0   0
//   0 0
//    0

for(r=4;r>=1;r--){
    s=''
    for(sp=4-r;sp>=1;sp--){
        s=s+' '

    }
    for(z=r;z>=1;z--){
        r==3&&z==2?s+='  ':s=s+'0 '

    }
    console.log(s);
}