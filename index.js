import express from "express";
import "dotenv/config";
import { mainRouter } from "./app/routers/main.router.js";
const app = express();
const port = process.env.PORT || 3001;

// on set le moteur de template et son dossier
app.set("view engine", "ejs");
app.set("views", "./app/views");

// set le dossier des fichiers statiques, sans ça pas de css
app.use(express.static('public'));

// on active nos router
app.use(mainRouter);

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});
