const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

// Exemple de route test
app.get('/', (req, res) => {
  res.send('Serveur backend opérationnel');
});

// Port d'écoute
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Serveur lancé sur http://localhost:${PORT}`);
});


const employesRoutes = require('./routes/employes');
app.use('/api/employes', employesRoutes);
