import { CoreModel } from "./Core.model.js";

// j'explique à difficulty que c'est un enfant de CoreModel
class Difficulty extends CoreModel {
    #name;
    constructor(obj) {
        // ici le mot clé super, appel le constructeur du parent
        // c'est l'équivalent de this.#id = obj.id (voir fonction constructeur du core model)
        super(obj);
        this.#name = obj.name;
    }
    get name() {
        return this.#name;
    }

    set name(value) {
        this.#name = value;
    }
}

const difficulty = new Difficulty({ id: 1, name: "facile" });
const difficultyTwo = new Difficulty({ id: 5, name: "difficile" });

console.log(difficulty.id);
console.log(difficultyTwo.id);
