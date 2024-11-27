import { CoreModel } from "./Core.model.js";
import { pgPool } from "./pgPool.js";

// j'explique à difficulty que c'est un enfant de CoreModel
export class DifficultyModel extends CoreModel {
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

    // permet de récupérer tous les éléments en bdd et de les instanciers
    static async findAll() {
        // je sors les rows de l'objet récupéré par pg pour avoir un tableau avec mes lignes de la bdd
        const { rows } = await pgPool.query("SELECT * FROM difficulty");
        // * la ligne ci dessus est un raccourcie de : 
        // const result = await pgPool.query("SELECT * FROM difficulty");
        // const rows = result.rows;
        // map parcours mes lignes
        // a chaque itération j'ai ma ligne de bdd dans object
        // je crée un nouveau tableau en remplaçant les lignes brut par l'instanciation de mon model
        return rows.map((object) => new this(object));
    }
    //  findOne
    static async findById(id){
        const { rows } = await pgPool.query("SELECT * FROM difficulty WHERE id = $1", [id]);
        
        // si aucun objet trouver je retourne null;
        if(rows.length === 0) return null;
        // je renvoi la première entré du tableau, je suis censé en récupéré qu'une donc la première entrée sera la
        return new this(rows[0]);
    }
    async create(){
        const { rows } = await pgPool.query("INSERT INTO difficulty (name) VALUES ($1) RETURNING id", [this.#name]);
        // * RETURNING + la ligne ci dessous permet d'utiliser l'id avec l'objet du moment qu'il a fait son create
        this.id = rows[0].id;
    }
    async update(){
        await pgPool.query("UPDATE difficulty SET name = $1 where id = $2", [this.#name, this.id]);
    }
    async delete(){
        await pgPool.query("DELETE FROM difficulty WHERE id = $1", [this.id]);
    }
}
