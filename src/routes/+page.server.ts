import { fail, redirect } from '@sveltejs/kit';
import { Database } from '@sqlitecloud/drivers'
import type { PageServerLoad } from './$types';
 const db = new Database("sqlitecloud://cxkpj6wgvz.g6.sqlite.cloud:8860/attrib.db?apikey=Y5QSgaH0vur8vLuiHgYOxkrybYAmbO8efxTL4AVg2C0")


export const load: PageServerLoad = async () => {
  const rows = await db.sql`SELECT horaire FROM reservations`;
    const horairesPrises = rows.map((r) => ({ ...r }));
    const horairesIndisponibles = horairesPrises.map((r) => r.horaire);
    // ex: ['18:20', '19:00']
  return { horairesIndisponibles };
};

export const actions = {
  default: async ({ request }) => {
    const data = await request.formData();
    const prenom = data.get('prenom')?.toString().trim();
    const horaire = data.get('horaire')?.toString().trim();

    if (!prenom || !horaire) {
      return fail(400, { error: 'Champs requis manquants.' });
    }

    try {
        await db.run('INSERT INTO reservations (prenom, horaire) VALUES (?, ?)', [prenom, horaire]);
            } catch (err) {
      console.error('Erreur SQLite:', err);
      return fail(500, { error: 'Erreur serveur.' });
        }
                
                redirect(303, '/sucess');

  }
};