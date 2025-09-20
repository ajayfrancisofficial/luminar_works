// 1
// 2 3 
// 4 5 6
// 7 8 9 10
count=0
for(r=1;r<=4;r++){
    s=''
    for(c=1;c<=r;c++){
        count++
        s=s+count+' '
    }
    console.log(s);
}