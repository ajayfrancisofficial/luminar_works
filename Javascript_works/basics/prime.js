var n=3
var flag=0
for(let i=2;i<=(n/2);i++){
    if(n%i==0){
        flag=1
        break
    }
    


}
if (flag==0){
    console.log("n is prime");

}
else{
    console.log("n is non prime");
}