const express = require('express');
const cors = require('cors');
const app = express();
const produitRoutes = require('./routes/produitRoutes');

app.use(cors());
app.use(express.json());

app.use('/api', produitRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Serveur backend démarré sur http://localhost:${PORT}`);
});
