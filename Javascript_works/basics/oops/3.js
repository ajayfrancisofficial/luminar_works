class Student{
    college='luminar'                                    //class attributes are instance variable by default
    setValues(name,rollno){
            this.name=name                   // now it is instance
            this.rollno=rollno                         // now it is instance
                             // now it is instance
    }
    displayData(){
        console.log("name is" ,this.name);
        console.log("rollno is" ,this.rollno);
        console.log("college is" ,this.college); 
    }

}
s1=new Student
s1.setValues('Ajay',15,'rset')
s1.displayData()
console.log(s1);                 //Student { college: 'luminar', name: 'Ajay', rollno: 15 }
                                //classname { key value pair}
                                // object is in curly brackets

// s2=new Student
// s2.setValues('Akash',16,'rset')
// s2.displayData()