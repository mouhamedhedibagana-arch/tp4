const sqlite3 = require('sqlite3').verbose();

// Connexion à la base de données SQLite
const db = new sqlite3.Database('./maBaseDeDonnees.sqlite', sqlite3.OPEN_READWRITE | sqlite3.OPEN_CREATE, (err) => {
  if (err) {
    console.error(err.message);
  } else {
    console.log('Connecté à la base de données SQLite.');

    // Étape 4 : table avec colonne adresse
    db.run(`CREATE TABLE IF NOT EXISTS personnes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nom TEXT NOT NULL,
      adresse TEXT
    )`, (err) => {
      if (err) {
        console.error(err.message);
      } else {
        // Insertion de données initiales
        db.get('SELECT COUNT(*) as count FROM personnes', [], (err, row) => {
          if (!err && row.count === 0) {
            const personnes = [
              { nom: 'Bob', adresse: '12 Rue de la Paix, Paris' },
              { nom: 'Alice', adresse: '5 Avenue des Fleurs, Lyon' },
              { nom: 'Charlie', adresse: '8 Boulevard Haussmann, Marseille' },
            ];
            personnes.forEach(({ nom, adresse }) => {
              db.run('INSERT INTO personnes (nom, adresse) VALUES (?, ?)', [nom, adresse]);
            });
            console.log('Données initiales insérées.');
          }
        });
      }
    });
  }
});

module.exports = db;
