import { CoreModel } from "./Core.model.js";

class AppUserModel extends CoreModel {
    // je crée toutes mes propriétés privés

    #email;
    #name;
    #firstname;
    #password;

    // constructeur qui est appellé automatiquement au moment d'un new (c'est une simple fonction)
    constructor(obj) {
        super(obj);
        this.#email = obj.email;
        this.#name = obj.name;
        this.#firstname = obj.firstname;
        this.#password = obj.password;
    }

    // du moment quej e fais object.email pour afficher, cette fonction est appelé automatiquement
    get email() {
        return this.#email;
    }

    // du moment que je fais objet.email = ... cette fonction est appellé automatiquement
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

    // il est possible de crée un getter qui ne reprend pas une propriété existante, souvent pour afficher le combiné de plusieurs propriétés
    get fullName() {
        return `${this.#firstname} ${this.#name}`;
    }
    // je pourrais meme faire un get tutu si l'envie m'en venais (pas très pertinent)
}

// simulation de bdd
const benFromBdd = {
    id: 1,
    email: "ben@gmail.com",
    name: "bailly",
    firstname: "ben",
    password: "azerty",
};

const ben = new AppUserModel(benFromBdd);

console.log(ben.id);
