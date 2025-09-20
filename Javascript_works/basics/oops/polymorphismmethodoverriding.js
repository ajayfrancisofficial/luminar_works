class Parent{
    buyphone(){
        console.log('nokia');
    }
}
class Child extends Parent{
    buyphone(){
        console.log('iphone');
    }
}
ch=new Child
ch.buyphone()