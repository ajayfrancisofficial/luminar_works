class Employee{
    constructor(id,name){
        console.log('constructor worked');
        this.id=id
        this.name=name
        this.display()
    }
    display(){
        console.log(this.id,this.name);
    }
}
obj=new Employee(1,'anu')