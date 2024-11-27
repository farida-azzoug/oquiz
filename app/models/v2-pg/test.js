import { DifficultyModel } from "./Difficulty.model.js";

// je crée une difficulté
// const newDifficulty = new DifficultyModel({ name: "extremement très difficile 5" });
// // je déclenche l'insert en bdd
// await newDifficulty.create();

// je récupère des difficultés
const difficulties = await DifficultyModel.findAll();

for (const difficulty of difficulties) {
    console.log(difficulty.name);
}

// je récupère une difficulté en particulé
const difficulty = await DifficultyModel.findById(3);

if (difficulty) {
    console.log(`${difficulty.name} - ${difficulty.id}`);
} else {
    console.log("404");
}

// difficulty.delete();
// en utilisant le setter name je l'a met à jour
// difficulty.name = "nom mis à jour";
// je sauvegarde en bdd avec la methode update
// difficulty.update();
