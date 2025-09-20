num=30
// if num is divisible by 3.. print fizz
// if num is divisible by 5..print buzz
//if num is divisibl by 15...print fizzbuzz
// if 15..... print fizzbuzz
if(num%15==0){
    console.log("fizzbuzz");
}
else if(num%5==0)
{
    console.log("buzz");
}
else if(num%3==0)
{console.log("fizz");}

else{console.log("invalid");}
