s='With Chrome profiles you can separate all your Chrome stuff. Create profiles for friends and family, or split between work and fun.'
//create a new array with words starting with given character
function wordswithgivenchar(a,b){
    a=a.toLowerCase()
    words=a.split(' ')
    newarray=[]
    for(i of words){
        if(i[0]==b){
            newarray.push(i)
        }
    }
    return newarray
}
console.log(wordswithgivenchar(s,'f'));


