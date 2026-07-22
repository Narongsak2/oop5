class ThermoStat{
  private _Temperature: number = 25;
  get Temp(){
    return this._Temperature;
  }
  set Temp(value: number){
    if(value >=15 && value <=20){
    this._Temperature = value;
    console.log("ปรับอุณหภูมิเป็น ",value);
  }else{
      console.log("อุณหภูมิที่ท่านต้องการไม่อยู่ในช่วงที่กำหนด")
  }
  }
}
const aircon = new ThermoStat();
aircon.Temp = 15;
console.log("อุณหภูมิขณะนี้ ",aircon.Temp);
