// class bank 
//acc creation as a constructor ...acno,name,bankname,balance=0
//deposit-amount //print the balance
//withdraw-amount // check whether balance is sufficient
//balance check

class Bank{
    bname='SBI'
    constructor(acno,name){
        this.balance=0
        this.acno=acno
        this.name=name
        console.log(this.name,this.bname,'bank account created');
        
    }
    dispbalance(){
        console.log('Balance is',this.balance);
        }
    deposit(depoamt){
        this.balance+=depoamt
        console.log(depoamt,"deposit successfull");
        this.dispbalance()

    }
    withdraw(withamt){
        if(withamt>this.balance){
            console.log('insufficient balance');
        }
        else{
            this.balance-=withamt
            console.log('your account has been debited with',withamt);
        }
        this.dispbalance()
    }

}
obj1=new Bank(2231,'ajay')
obj1.deposit(1000)
obj1.withdraw(200)
obj1.withdraw(800)
obj1.dispbalance()