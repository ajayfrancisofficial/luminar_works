//calculator
//n1, n2 attributes
//methods- add, sub,mul,div

class Calculator{
        constructor(n1,n2){
            this.n1=n1
            this.n2=n2
        }
        add(){
            console.log('sum is',this.n1+this.n2);
        }
        sub(){
            console.log('difference is',this.n1-this.n2);
        }
        mul(){
            console.log('product is',this.n1*this.n2);
        }
        div(){
            console.log('quotient is',this.n1/this.n2);
        }
}
o1=new Calculator(5,3)
o1.add()
o1.sub()
o1.mul()
o1.div()