// Avant la poo et les classes on utilisait des objets pour définir des entités complexes

// const aragorn = {
//     name: "Aragorn",
//     health: 100,
//     weapon: "sword",
//     attack: (target) => {
//         console.log(`${aragorn.name} is attacking ${target.name} with ${aragorn.weapon}`);
//     }
// }
// const lurtz = {
//     name: "Lurtz",
//     health: 80,
//     weapon: "bow",
//     attack: (target) => {
//         console.log(`${lurtz.name} is attacking ${target.name} with ${lurtz.weapon}`);
//     }
// }

// aragorn.attack(lurtz);
// lurtz.attack(aragorn);

// lien doc: https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Classes
// Le mot clé class permet de crée une classe 
class Hero {

    // ici on met nos propriétés
    // # signifie propriété privé
    // propriété privé signifie accessible uniquement depuis l'interieur de la classe
    #health = 100;
    name;
    weapon;
    // le constructeur est appelé lors de la création de l'objet avec le mot clé new, les paramètres dans le new sont les paramètres passé à la fonction constructeur
    // le this ici fait référence à l'instance de l'objet
    constructor(name, weapon){
        // name et weapon vont être dynamique
        this.name = name;
        this.weapon = weapon;
    };
    // un setter est automatiquement appelé lors de la modification de la propriété du même nom
    // en faisant monObjet.health = ... j'accederait à cette fonction
    set health(value){
        this.#health = value;
        console.log(`${this.name} vient de se faire attaquer, sa vie est de ${this.#health}`);
    }

    // du moment que j'ai un setter et que je passe en propriété privé, si je veux rendre accessible la valeur depuis l'exterieur je fais un getter 
    // en faisant monObjet.health j'accederai à cette fonction
    get health(){
        return this.#health;
    }

    attack(target){
        console.log(`${this.name} is attacking ${target.name} with ${this.weapon}`);
        target.health -= 50;
    }
}

// ceci est une instance d'un Hero
// on peut comparer une instance à un objet
// on peut créer autant d'instance que l'on veut
// chaque instance est indépendante des autres
const aragorn = new Hero("Aragorn", "sword");
const boromir = new Hero("Boromir", "sword");
const lurtz = new Hero("Lurtz","bow");
lurtz.attack(boromir);

