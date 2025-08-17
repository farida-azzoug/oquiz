import { CoreModel } from "./Core.model.js";

export class AppUserModel extends CoreModel {
    // je crée toutes mes propriétés privés
    #email;
    #name;
    #firstname;
    #password;

    // j appelle le constructeur
    constructor(obj) {
        super(obj);
        this.#email = obj.email;
        this.#name = obj.name;
        this.#firstname = obj.firstname;
        this.#password = obj.password;
    }

    // j appelle la fonction get email
    get email() {
        return this.#email;
    }


    set email(value) {
        // if email correct 
        this.#email = value;
    }

    get name() {
        return this.#email;
    }

    set name(value) {
        this.#name = value;
    }

    get firstname() {
        return this.#firstname;
    }

    set firstname(value) {
        this.#firstname = value;
    }

    get password(){
        return this.#password;
    }

    set password(value){
        this.#password = value;
    }


    get fullName() {
        return `${this.#firstname} ${this.#name}`;
    }
   
}