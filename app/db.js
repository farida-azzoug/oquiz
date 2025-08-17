import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();
console.log('Variables d’environnement chargées ✅');

export const client = new pg.Client({
  connectionString: process.env.PGURL,
});
console.log('Client PostgreSQL créé ✅');

await client.connect();

console.log('Connexion à la base réussie !');