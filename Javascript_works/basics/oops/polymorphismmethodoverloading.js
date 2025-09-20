class A{
    methoda(n){
        this.n=n
        console.log('first method',this.n);
    }
    methoda(){
        console.log('second method');
    }
}
obj=new A
obj.methoda(3)

//js does not support method overloading :(