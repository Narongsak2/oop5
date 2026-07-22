class Product {
  private _price: number = 0;
  get price(){
    return this._price;
  }
  set price(value: number){
    if(value>0){
    this._price = value;
  }else{
    console.error("ราคาสินค้าต้องไม่ติดลบ");
  }
}
}
const prod1 = new Product();
prod1.price = -200;
console.log(prod1.price);