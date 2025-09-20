s='With Chrome profiles you can separate all your Chrome stuff. Create profiles for friends and family, or split between work and fun.'
// find the no. of words that starts with vowels
vowels=['a','e','i','o','u','A','E','I','O','U']
count=0
words=s.split(' ')
for(i of words){
    for(j of vowels){
        if(i[0]==j){
           
            count++
        }

    }
}
console.log(count);