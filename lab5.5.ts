class FitnessProfile{
    private _weight: number = 0;
    private _height: number = 0;
    set weight(d: number){
        if(d > 0){
            this._weight = d;
        }else{
            console.error("enter more then 0");
        }
        
    }
    set height(d: number){
        if(d > 0){
            this._height = d;
        }else{
            console.error("enter more then 0");
        }
        
    }
    get bmi(){
        return this._weight / (this._height*this._height);
    }
}


let mypro = new FitnessProfile();

mypro.height = 1.60;
mypro.weight = 60;
console.log(mypro.bmi);