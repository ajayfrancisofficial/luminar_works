// 5.Write a function to find the common characters in two strings?
// eq:commonElements("Education","Menu")
// out: common characters are = enu

console.log(commonElements("Education","Menu"));

function commonElements(a,b){
    newstr=''
    a=a.toLowerCase()
    b=b.toLowerCase()

    for(i of a){
        for(j of b){
            if(i==j){
                newstr+=i
            }
        }
    }
    return newstr
}