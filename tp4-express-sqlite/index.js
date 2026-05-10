const express = require('express');
const db = require('./database');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');

const app = express();
app.use(express.json());

const PORT = 3000;

// Swagger doc (Étape 7)
try {
  const swaggerDoc = YAML.load('./openapi.yaml');
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDoc));
  console.log('Swagger UI disponible sur http://localhost:3000/api-docs');
} catch {
  console.log('openapi.yaml non trouvé, Swagger désactivé.');
}

// Route racine
app.get('/', (req, res) => {
  res.json({
    message: 'Registre de personnes ! Choisissez le bon routage !',
    routes: {
      list: 'GET /personnes',
      one: 'GET /personnes/:id',
      create: 'POST /personnes',
      update: 'PUT /personnes/:id',
      delete: 'DELETE /personnes/:id',
    },
    docs: 'GET /api-docs',
  });
});

// Récupérer toutes les personnes
app.get('/personnes', (req, res) => {
  db.all('SELECT * FROM personnes', [], (err, rows) => {
    if (err) {
      return res.status(400).json({ error: err.message });
    }
    res.json({ message: 'success', data: rows });
  });
});

// Récupérer une personne par ID
app.get('/personnes/:id', (req, res) => {
  const id = req.params.id;
  db.get('SELECT * FROM personnes WHERE id = ?', [id], (err, row) => {
    if (err) {
      return res.status(400).json({ error: err.message });
    }
    if (!row) {
      return res.status(404).json({ error: 'Personne non trouvée' });
    }
    res.json({ message: 'success', data: row });
  });
});

// Créer une nouvelle personne
app.post('/personnes', (req, res) => {
  const { nom, adresse } = req.body;
  if (!nom) {
    return res.status(400).json({ error: 'Le champ "nom" est obligatoire' });
  }
  db.run('INSERT INTO personnes (nom, adresse) VALUES (?, ?)', [nom, adresse || null], function (err) {
    if (err) {
      return res.status(400).json({ error: err.message });
    }
    res.status(201).json({ message: 'success', data: { id: this.lastID } });
  });
});

// Mettre à jour une personne
app.put('/personnes/:id', (req, res) => {
  const id = req.params.id;
  const { nom, adresse } = req.body;
  if (!nom) {
    return res.status(400).json({ error: 'Le champ "nom" est obligatoire' });
  }
  db.run('UPDATE personnes SET nom = ?, adresse = ? WHERE id = ?', [nom, adresse || null, id], function (err) {
    if (err) {
      return res.status(400).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Personne non trouvée' });
    }
    res.json({ message: 'success' });
  });
});

// Supprimer une personne
app.delete('/personnes/:id', (req, res) => {
  const id = req.params.id;
  db.run('DELETE FROM personnes WHERE id = ?', [id], function (err) {
    if (err) {
      return res.status(400).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Personne non trouvée' });
    }
    res.json({ message: 'success' });
  });
});

app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
