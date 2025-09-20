class Person{
        setValues(name,age,location){
                this.name=name                   // now it is instance
                this.age=age                         // now it is instance
                this.place=location                  // now it is instance
        }
        displayData(){
            console.log("Person's name is" ,this.name);
            console.log("Person's age is" ,this.age);
            console.log("Person's location is" ,this.place);
        }

}
// instance varialble- insatance keyword is 'this'
pe1=new Person
pe1.setValues('Anu',23,'Kochi')
pe1.displayData()
p2=new Person
p2.setValues('Ajay',22,"Manjummel")
p2.displayData()
