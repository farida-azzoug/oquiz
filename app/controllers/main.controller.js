import { QuizModel } from "../models/v2-pg/Quiz.model.js";
export const displayHome = async(req, res) => {
     try {
        const quizzes = await QuizModel.findAll();
        res.render("main/home", { quizzes });
    } catch (error) {
        console.error("Erreur lors du chargement des quiz :", error);
        res.status(500).send("Erreur serveur");
    }
};