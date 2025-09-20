class Person{                     // 1st letter of class name should be capital 
    walk(){
        console.log("person is walking");               // this is a class method
    }                                                       // it wll not have function keyword
    read(){
        console.log('person is reading');
    }
}

obj1=new Person                                                 // new is used to create a new object
obj1.read()                                                     // new object is stored in obj1.....here, obj1 is called a reference
obj1.walk()

obj2=new Person
obj2.walk()