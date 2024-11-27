export class CoreModel{
    #id;

    constructor(obj){
        this.#id = obj.id;
    }

    get id(){
        return this.#id;
    }

    set id(value){
        this.#id = value;
    }
    
}