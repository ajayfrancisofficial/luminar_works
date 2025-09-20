class A{                                            //parentclass or superclass or baseclass
    methoda(){
        console.log('inside A class');
    }
}
class B extends A{                  //class childclass extends parentclass
    methodb(){                                            // class B is childclass or subclass or derivedclass
        console.log('inside B class');
    }
}

objb=new B
objb.methodb()
objb.methoda()