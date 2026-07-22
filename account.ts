class Bankaccount {
    public readonly accno: string;
    private balance: number = 0;
    constructor(a: string){
    this.accno = a;
  }
    public deposit(d: number){
      if(d>0){
      this.balance += d;
      console.log("ฝากเงิน",d,"เข้าบัญชี",this.accno);
      }else{ 
        console.error("ไม่สามารถฝากเงินด้วยจำนวนติดลลบได้")
      }
    } 
    public withdraw(w: number){
      if(this.balance>=w){
        this.balance -=w;
        console.log("ถอนเงิน",w,"ออกบัญชี",this.accno);
      }else{
        console.log("ยอดเงินไม่เพียงพอ");

      }
    }
    public showBal(){
        return this.balance;
    }

  }

const acc1 = new Bankaccount("11234576543");
acc1.deposit(1000);
console.log(acc1.accno,": ",acc1.showBal());
acc1.deposit(5000);
console.log(acc1.accno,": ",acc1.showBal());
acc1.withdraw(-500);
console.log(acc1.accno,": ",acc1.showBal());

const acc2 = new Bankaccount("1666666666666666666663");
acc2.deposit(5000);
console.log(acc2.accno,": ",acc2.showBal());
