// 3.Write a function to find first and last vowels in a string?
// eq: firstAndLastV("luminar technolab")
// out: first vowel =u
// last vowel =a



firstAndLastV("luminar technolab")
function firstAndLastV(s){
    v=''
    for(i of s){
        if(i=='a'||i=='e'||i=='i'||i=='o'||i=='u'){
            v+=i
        }
    }
    console.log('first vowel=',v[0]);
    console.log('last vowel=',v[v.length-1]);

}