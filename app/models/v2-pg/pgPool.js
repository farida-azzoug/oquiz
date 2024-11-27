import pg from "pg";
// ! EN ATTENDANT DE PASSER PAR OQUIZ
import dotenv from "dotenv";
dotenv.config({ path: "../../../.env" });
// !
// pools will use environment variables
// for connection information
export const pgPool = new pg.Pool();