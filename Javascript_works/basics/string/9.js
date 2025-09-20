//write a fn to find the count of vowels and consonants in a string
function VandC(s){
    s=s.toLowerCase()
    console.log(s);
    Vcount=0
    for(i of s){
        if(i=='a'||i=='e'||i=='i'||i=='o'||i=='u'){
            Vcount++
        }
    }
    console.log('vowel count is',Vcount);
    console.log('consonant count is',s.length-Vcount);                  // but this counts spaces toooo

} 
VandC('ABAHHACSDVHJBSVBSAHSFAHSFAHDF')